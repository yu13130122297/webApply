// content.js - 接收侧边栏填表消息

(function() {
  'use strict';

  let lastFocusedElement = null;
  let messageListener = null;

  // ==================== 工具函数 ====================

  function isEditableElement(element) {
    if (!element || !element.tagName) return false;

    const tag = element.tagName.toLowerCase();
    const editable = element.getAttribute('contenteditable') === 'true';

    return (
      tag === 'input' ||
      tag === 'textarea' ||
      tag === 'select' ||
      editable
    );
  }

  // ==================== 填表核心逻辑 ====================

  function getNativeSetters() {
    try {
      return {
        inputValueSetter: Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value')?.set,
        textAreaValueSetter: Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype, 'value')?.set,
        inputCheckedSetter: Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'checked')?.set
      };
    } catch (e) {
      console.warn('无法获取原生setter:', e);
      return {
        inputValueSetter: null,
        textAreaValueSetter: null,
        inputCheckedSetter: null
      };
    }
  }

  function safeSetValue(element, value) {
    if (!element || !value) return false;

    // 检查扩展上下文是否有效
    if (!chrome.runtime || !chrome.runtime.id) {
      console.log('扩展上下文已失效，无法填表');
      return false;
    }

    try {
      const setters = getNativeSetters();

      if (element.tagName === 'INPUT') {
        const type = element.type.toLowerCase();

        if (type === 'checkbox' || type === 'radio') {
          if (setters.inputCheckedSetter) {
            setters.inputCheckedSetter.call(element, value === true || value === 'true' || value === '1');
            triggerEvents(element, 'click', 'change');
          }
        } else if (type === 'file') {
          console.warn('Cannot set value on file input programmatically');
          return false;
        } else {
          if (setters.inputValueSetter) {
            setters.inputValueSetter.call(element, value);
            triggerEvents(element, 'input', 'change', 'blur');
          }
        }
      } else if (element.tagName === 'TEXTAREA') {
        if (setters.textAreaValueSetter) {
          setters.textAreaValueSetter.call(element, value);
          triggerEvents(element, 'input', 'change', 'blur');
        }
      } else if (element.tagName === 'SELECT') {
        element.value = value;
        triggerEvents(element, 'change', 'blur');
      } else if (element.isContentEditable) {
        element.textContent = value;
        triggerEvents(element, 'input', 'blur');
      } else {
        console.warn('Unsupported element type:', element.tagName);
        return false;
      }

      // highlightElement(element);  // 移除绿色高亮
      return true;
    } catch (error) {
      console.error('Error setting value:', error);
      return false;
    }
  }

  function triggerEvents(element, ...eventNames) {
    eventNames.forEach(eventName => {
      const event = new Event(eventName, {
        bubbles: true,
        cancelable: true
      });

      if (eventName === 'input') {
        event.inputType = 'insertText';
        event.data = '1';
      }

      element.dispatchEvent(event);
    });
  }

  // ==================== 焦点追踪 ====================

  function handleFocus(event) {
    const target = event.target;

    if (isEditableElement(target)) {
      lastFocusedElement = target;
      console.log('输入框已聚焦:', target);
    }
  }

  // ==================== 消息监听 ====================

  // 自动填入所有表单
  function autoFillAll(categories) {
    let filledCount = 0;

    // 构建标签到值的映射
    const labelToValue = {};
    categories.forEach(category => {
      category.fields.forEach(field => {
        labelToValue[field.label.toLowerCase()] = field.value;
      });
    });

    // 获取页面所有可编辑元素
    const editableElements = document.querySelectorAll('input:not([type="file"]):not([type="hidden"]), textarea, select');
    editableElements.forEach(element => {
      let labelText = '';

      // 尝试获取标签文本
      if (element.id) {
        const label = document.querySelector(`label[for="${element.id}"]`);
        if (label) labelText = label.textContent.trim();
      }

      // 尝试获取父级标签
      if (!labelText) {
        const parentLabel = element.closest('label');
        if (parentLabel) {
          labelText = parentLabel.textContent.replace(/[\*:\s]/g, '').trim();
        }
      }

      // 尝试获取 placeholder 或 name
      if (!labelText && element.placeholder) {
        labelText = element.placeholder.trim();
      }
      if (!labelText && element.name) {
        labelText = element.name.trim();
      }

      // 尝试匹配标签并填入值
      if (labelText) {
        const lowerLabelText = labelText.toLowerCase();

        // 精确匹配
        if (labelToValue[lowerLabelText]) {
          if (safeSetValue(element, labelToValue[lowerLabelText])) {
            filledCount++;
          }
        } else {
          // 模糊匹配
          for (const [key, value] of Object.entries(labelToValue)) {
            if (key.includes(lowerLabelText) || lowerLabelText.includes(key)) {
              if (safeSetValue(element, value)) {
                filledCount++;
                break;
              }
            }
          }
        }
      }
    });

    return filledCount;
  }

  function handleMessages(message, _sender, sendResponse) {
    console.log('收到消息:', message, 'lastFocusedElement:', lastFocusedElement);
    if (message.type === 'FILL_VALUE') {
      if (lastFocusedElement && document.contains(lastFocusedElement) && isEditableElement(lastFocusedElement)) {
        const success = safeSetValue(lastFocusedElement, message.value);
        console.log('填表结果:', success);
        if (sendResponse) sendResponse({ success: success });
      } else {
        console.log('无法填表，输入框无效');
        if (sendResponse) sendResponse({ success: false, error: 'no_focus' });
      }
      return true; // 保持消息通道开放以支持异步响应
    } else if (message.type === 'AUTO_FILL_ALL') {
      const filledCount = autoFillAll(message.categories);
      if (sendResponse) sendResponse({ success: true, filledCount: filledCount });
      return true;
    }
  }

  // ==================== 清理函数 ====================

  function cleanup() {
    if (messageListener) {
      chrome.runtime.onMessage.removeListener(messageListener);
      messageListener = null;
    }
  }

  // 监听扩展卸载事件
  window.addEventListener('unload', cleanup);

  // ==================== 初始化 ====================

  function init() {
    // 检查扩展上下文是否有效
    if (!chrome.runtime || !chrome.runtime.id) {
      console.log('扩展上下文已失效');
      return;
    }

    // 检查是否已经存在
    if (document.querySelector('.fill-assistant-inited')) {
      return;
    }

    // 添加标记防止重复初始化
    const marker = document.createElement('div');
    marker.className = 'fill-assistant-inited';
    marker.style.display = 'none';
    document.body.appendChild(marker);

    // 设置全局事件监听
    document.addEventListener('focusin', handleFocus, true);

    // 监听Chrome消息
    messageListener = handleMessages;
    chrome.runtime.onMessage.addListener(messageListener);

    console.log('智能填表助手已加载');
  }

  // 延迟初始化，避免与页面加载冲突
  setTimeout(init, 100);

})();
