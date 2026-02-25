// sidepanel.js - 侧边栏逻辑

let categories = [];
let currentEditingCategory = null;
let currentEditingField = null;
let currentCategoryId = null;
let isEditMode = false;

// 默认数据
const defaultCategories = [
  {
    categoryId: "c_1",
    categoryName: "基本信息",
    fields: [
      { id: "f_1", label: "姓名", value: "于芷川" },
      { id: "f_2", label: "性别", value: "男" },
      { id: "f_3", label: "年龄", value: "24岁" },
      { id: "f_4", label: "工作经验", value: "无经验 / 实习" },
      { id: "f_5", label: "现居地", value: "辽宁-本溪-桓仁满族自治县" },
      { id: "f_6", label: "手机号", value: "131****2297" },
      { id: "f_7", label: "邮箱", value: "********7@163.com" },
      { id: "f_8", label: "户口/籍贯", value: "辽宁-本溪-桓仁满族自治县" },
      { id: "f_9", label: "民族", value: "满族" },
      { id: "f_10", label: "政治面貌", value: "中共预备党员" },
      { id: "f_11", label: "婚姻状况", value: "未婚" },
      { id: "f_12", label: "目前行业", value: "软件和信息技术服务业" },
      { id: "f_13", label: "身高", value: "172cm" },
      { id: "f_14", label: "体重", value: "63kg" },
      { id: "f_15", label: "兴趣爱好", value: "跑步，视频创作，健身" },
      { id: "f_16", label: "通信地址", value: "辽宁省本溪市桓仁满族自治县" },
      { id: "f_17", label: "紧急联系人", value: "于忠文，139****9422" }
    ]
  },
  {
    categoryId: "c_2",
    categoryName: "求职意向",
    fields: [
      { id: "f_18", label: "期望职位1", value: "Java工程师" },
      { id: "f_19", label: "期望薪资1", value: "9-11K" },
      { id: "f_20", label: "期望地点1", value: "北京" },
      { id: "f_21", label: "期望职位2", value: "前端开发" },
      { id: "f_22", label: "期望薪资2", value: "9-11K" },
      { id: "f_23", label: "期望地点2", value: "北京" },
      { id: "f_24", label: "期望职位3", value: "算法工程师" },
      { id: "f_25", label: "期望薪资3", value: "9-11K" },
      { id: "f_26", label: "期望地点3", value: "中国" }
    ]
  },
  {
    categoryId: "c_3",
    categoryName: "教育经历",
    fields: [
      { id: "f_27", label: "硕士学校", value: "东北师范大学" },
      { id: "f_28", label: "硕士时间", value: "2024-09至2027-06" },
      { id: "f_29", label: "硕士学历", value: "硕士 | 全日制 | 统招 | 有学位证" },
      { id: "f_30", label: "硕士专业", value: "计算机技术（电子信息硕士）" },
      { id: "f_31", label: "硕士排名", value: "前5%" },
      { id: "f_32", label: "本科学校", value: "沈阳理工大学" },
      { id: "f_33", label: "本科时间", value: "2019-09至2023-06" },
      { id: "f_34", label: "本科学历", value: "本科 | 全日制 | 统招 | 有学位证" },
      { id: "f_35", label: "本科专业", value: "物联网工程（工学学士）" },
      { id: "f_36", label: "本科排名", value: "前10%" }
    ]
  },
  {
    categoryId: "c_4",
    categoryName: "实习经历",
    fields: [
      { id: "f_37", label: "实习公司1", value: "百度时代网络技术（北京）有限公司" },
      { id: "f_38", label: "实习职位1", value: "全栈工程师（偏前端）| 实习" },
      { id: "f_39", label: "实习时间1", value: "2026-01至今" },
      { id: "f_40", label: "实习公司2", value: "吉林省科技创新研究院" },
      { id: "f_41", label: "实习职位2", value: "全栈开发 | 国企" },
      { id: "f_42", label: "实习时间2", value: "2024-12至2025-05" }
    ]
  },
  {
    categoryId: "c_5",
    categoryName: "项目经历",
    fields: [
      { id: "f_43", label: "项目1名称", value: "臻颜·医美智能管理平台" },
      { id: "f_44", label: "项目1时间", value: "2025-08至2025-12" },
      { id: "f_45", label: "项目1角色", value: "负责人" },
      { id: "f_46", label: "项目1技术栈", value: "Qwen3、多Agent、FastAPI、LangChain、SpringCloud、Seata、Elasticsearch、RAG、Redis、MySQL、RabbitMQ" },
      { id: "f_47", label: "项目2名称", value: "面向个性化学习的多智能体知识增强框架" },
      { id: "f_48", label: "项目2时间", value: "2025-05至2025-08" },
      { id: "f_49", label: "项目2角色", value: "负责人" },
      { id: "f_50", label: "项目2技术栈", value: "Flask、Qwen3、MongoDB、Redis、GraphRAG、多模态动态融合、小样本增强、类别自适应后验置信网络" }
    ]
  },
  {
    categoryId: "c_6",
    categoryName: "获奖证书",
    fields: [
      { id: "f_51", label: "英语等级", value: "大学英语六级 CET-6" },
      { id: "f_52", label: "竞赛奖项1", value: "中国大学生计算机设计大赛国家二等奖" },
      { id: "f_53", label: "竞赛奖项2", value: "辽宁省普通高等学校本科大学生计算机设计竞赛一等奖" },
      { id: "f_54", label: "竞赛奖项3", value: "ChinaVis可视化挑战赛国家二等奖" },
      { id: "f_55", label: "竞赛奖项4", value: "ICAN创新创业国家二等奖" },
      { id: "f_56", label: "竞赛奖项5", value: "挑战杯区域金奖" }
    ]
  },
  {
    categoryId: "c_7",
    categoryName: "自我评价",
    fields: [
      { id: "f_57", label: "自我评价", value: "学习能力强且对技术充满热情，能快速掌握新知识并应用于实践；具备良好的沟通与团队协作能力，代码规范、责任感强，做事有始有终；懂基础设计与剪辑，可提供跨领域辅助。" }
    ]
  }
];

// DOM 元素
const elements = {
  categoriesContainer: document.getElementById('categoriesContainer'),
  actionsBar: document.getElementById('actionsBar'),
  editToggleBtn: document.getElementById('editToggleBtn'),
  autoFillBtn: document.getElementById('autoFillBtn'),
  addCategoryBtn: document.getElementById('addCategoryBtn'),
  saveAllBtn: document.getElementById('saveAllBtn'),
  toast: document.getElementById('toast'),
  categoryModal: document.getElementById('categoryModal'),
  fieldModal: document.getElementById('fieldModal'),
  confirmModal: document.getElementById('confirmModal'),
  categoryModalTitle: document.getElementById('categoryModalTitle'),
  fieldModalTitle: document.getElementById('fieldModalTitle'),
  confirmMessage: document.getElementById('confirmMessage'),
  categoryName: document.getElementById('categoryName'),
  fieldLabel: document.getElementById('fieldLabel'),
  fieldValue: document.getElementById('fieldValue'),
  saveCategoryBtn: document.getElementById('saveCategoryBtn'),
  saveFieldBtn: document.getElementById('saveFieldBtn'),
  confirmCancelBtn: document.getElementById('confirmCancelBtn'),
  confirmOkBtn: document.getElementById('confirmOkBtn')
};

// 确认回调函数
let confirmCallback = null;

// 生成唯一ID
function generateId(prefix) {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

// 从存储加载数据
async function loadData() {
  try {
    const result = await chrome.storage.local.get('categories');
    categories = result.categories || defaultCategories;
    renderCategories();
  } catch (error) {
    console.error('加载数据失败:', error);
    categories = defaultCategories;
    renderCategories();
  }
}

// 保存数据到存储
async function saveData() {
  try {
    await chrome.storage.local.set({ categories: categories });
    console.log('保存成功');
  } catch (error) {
    console.error('保存数据失败:', error);
  }
}

// HTML转义
function escapeHtml(text) {
  if (!text) return '';
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// 显示提示消息
function showToast(message, type = '') {
  elements.toast.textContent = message;
  elements.toast.className = 'toast ' + type;
  setTimeout(() => {
    elements.toast.classList.add('hidden');
    elements.toast.className = 'toast hidden';
  }, 2000);
}

// 自定义确认弹窗
function showConfirm(message, callback) {
  elements.confirmMessage.textContent = message;
  confirmCallback = callback;
  openModal(elements.confirmModal);
}

// 切换编辑模式
function toggleEditMode() {
  isEditMode = !isEditMode;

  if (isEditMode) {
    elements.editToggleBtn.classList.add('active');
    elements.editToggleBtn.textContent = '完成';
    elements.actionsBar.classList.add('visible');
    elements.addCategoryBtn.style.display = 'inline-flex';
    elements.autoFillBtn.style.display = 'none';
  } else {
    elements.editToggleBtn.classList.remove('active');
    elements.editToggleBtn.textContent = '编辑';
    elements.actionsBar.classList.remove('visible');
    elements.addCategoryBtn.style.display = 'none';
    elements.autoFillBtn.style.display = 'inline-flex';
  }

  renderCategories();
}

// 渲染分类列表
function renderCategories() {
  elements.categoriesContainer.innerHTML = '';

  if (categories.length === 0) {
    elements.categoriesContainer.innerHTML = `
      <div class="empty-state">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1">
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
          <line x1="3" y1="9" x2="21" y2="9"></line>
          <line x1="9" y1="21" x2="9" y2="9"></line>
        </svg>
        <p>暂无数据</p>
      </div>
    `;
    return;
  }

  if (isEditMode) {
    renderEditMode();
  } else {
    renderViewMode();
  }
}

// 渲染浏览模式
function renderViewMode() {
  categories.forEach((category) => {
    const card = document.createElement('div');
    card.className = 'category-card';

    const tagsHtml = category.fields.map(field => {
      return `<span class="field-tag" data-value="${escapeHtml(field.value)}" title="${escapeHtml(field.label)}：${escapeHtml(field.value)}">${escapeHtml(field.label)}</span>`;
    }).join('');

    card.innerHTML = `
      <div class="category-header">
        <span class="category-title">${escapeHtml(category.categoryName)}</span>
      </div>
      <div class="category-body">
        <div class="tags-container">
          ${tagsHtml}
        </div>
      </div>
    `;

    elements.categoriesContainer.appendChild(card);
  });
}

// 渲染编辑模式
function renderEditMode() {
  categories.forEach((category, categoryIndex) => {
    const card = document.createElement('div');
    card.className = 'category-card';

    const fieldsHtml = category.fields.map((field, fieldIndex) => `
      <div class="field-item">
        <div class="field-info">
          <div class="field-label">${escapeHtml(field.label)}</div>
          <div class="field-value">${escapeHtml(field.value)}</div>
        </div>
        <div class="field-actions">
          <button class="btn-icon" data-action="editField" data-category="${categoryIndex}" data-field="${fieldIndex}" title="编辑字段">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
            </svg>
          </button>
          <button class="btn-icon" data-action="deleteField" data-category="${categoryIndex}" data-field="${fieldIndex}" title="删除字段">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="3 6 5 6 21 6"></polyline>
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
            </svg>
          </button>
        </div>
      </div>
    `).join('');

    card.innerHTML = `
      <div class="category-header">
        <span class="category-title">${escapeHtml(category.categoryName)}</span>
        <div class="field-actions" style="margin-left: auto;">
          <button class="btn-icon" data-action="editCategory" data-index="${categoryIndex}" title="编辑分类">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
            </svg>
          </button>
          <button class="btn-icon" data-action="deleteCategory" data-index="${categoryIndex}" title="删除分类">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="3 6 5 6 21 6"></polyline>
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
            </svg>
          </button>
        </div>
      </div>
      <div class="category-body">
        <div class="fields-list">
          ${fieldsHtml}
        </div>
        <button class="add-field-btn" data-action="addField" data-category="${categoryIndex}">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
          添加字段
        </button>
      </div>
    `;

    elements.categoriesContainer.appendChild(card);
  });
}

// 发送填表消息到 content script
function sendFillMessage(value) {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    if (tabs[0]) {
      chrome.tabs.sendMessage(tabs[0].id, { type: 'FILL_VALUE', value: value }, (response) => {
        if (chrome.runtime.lastError) {
          showToast('请先点击页面上的输入框', 'error');
        } else if (!response || !response.success) {
          showToast('请先点击页面上的输入框', 'error');
        }
      });
    } else {
      showToast('无法获取当前页面', 'error');
    }
  });
}

// 一键自动填入所有表单
function autoFillAll() {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    if (tabs[0]) {
      chrome.tabs.sendMessage(tabs[0].id, { type: 'AUTO_FILL_ALL', categories: categories }, (response) => {
        if (chrome.runtime.lastError) {
          showToast('请先打开网页并刷新', 'error');
        } else if (response && response.filledCount !== undefined) {
          showToast(`已自动填入 ${response.filledCount} 个字段`, 'success');
        } else {
          showToast('自动填入完成', 'success');
        }
      });
    } else {
      showToast('无法获取当前页面', 'error');
    }
  });
}

// 打开弹窗
function openModal(modal) {
  modal.classList.remove('hidden');
}

// 关闭弹窗
function closeModal(modal) {
  modal.classList.add('hidden');
}

// 显示分类弹窗
function showCategoryModal(category = null) {
  currentEditingCategory = category;
  if (category) {
    elements.categoryModalTitle.textContent = '编辑分类';
    elements.categoryName.value = category.categoryName;
  } else {
    elements.categoryModalTitle.textContent = '新增分类';
    elements.categoryName.value = '';
  }
  openModal(elements.categoryModal);
}

// 显示字段弹窗
function showFieldModal(categoryId, field = null) {
  currentCategoryId = categoryId;
  currentEditingField = field;
  if (field) {
    elements.fieldModalTitle.textContent = '编辑字段';
    elements.fieldLabel.value = field.label;
    elements.fieldValue.value = field.value;
  } else {
    elements.fieldModalTitle.textContent = '新增字段';
    elements.fieldLabel.value = '';
    elements.fieldValue.value = '';
  }
  openModal(elements.fieldModal);
}

// 保存分类
function saveCategory() {
  const name = elements.categoryName.value.trim();
  if (!name) return;

  if (currentEditingCategory) {
    currentEditingCategory.categoryName = name;
  } else {
    categories.push({
      categoryId: generateId('c'),
      categoryName: name,
      fields: []
    });
  }

  saveData();
  renderCategories();
  closeModal(elements.categoryModal);
  showToast('分类保存成功', 'success');
}

// 保存字段
function saveField() {
  const label = elements.fieldLabel.value.trim();
  const value = elements.fieldValue.value.trim();

  if (!label || !value) return;

  const category = categories[currentCategoryId];
  if (currentEditingField) {
    currentEditingField.label = label;
    currentEditingField.value = value;
  } else {
    category.fields.push({
      id: generateId('f'),
      label: label,
      value: value
    });
  }

  saveData();
  renderCategories();
  closeModal(elements.fieldModal);
  showToast('字段保存成功', 'success');
}

// 删除分类
function deleteCategory(index) {
  showConfirm('确定要删除这个分类及其所有字段吗？', () => {
    categories.splice(index, 1);
    saveData();
    renderCategories();
    showToast('分类已删除', 'success');
  });
}

// 删除字段
function deleteField(categoryIndex, fieldIndex) {
  showConfirm('确定要删除这个字段吗？', () => {
    categories[categoryIndex].fields.splice(fieldIndex, 1);
    saveData();
    renderCategories();
    showToast('字段已删除', 'success');
  });
}

// 事件监听
function setupEventListeners() {
  // 一键填入
  elements.autoFillBtn.addEventListener('click', autoFillAll);

  // 切换编辑模式
  elements.editToggleBtn.addEventListener('click', toggleEditMode);

  // 新增分类
  elements.addCategoryBtn.addEventListener('click', () => {
    showCategoryModal();
  });

  // 保存所有配置
  elements.saveAllBtn.addEventListener('click', () => {
    saveData();
    showToast('保存成功！', 'success');
  });

  // 关闭弹窗按钮
  document.querySelectorAll('.modal-close, .modal-cancel').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const modal = btn.closest('.modal');
      if (modal === elements.confirmModal) {
        closeModal(elements.confirmModal);
        confirmCallback = null;
      } else {
        closeModal(modal);
      }
    });
  });

  // 确认弹窗按钮
  elements.confirmCancelBtn.addEventListener('click', () => {
    closeModal(elements.confirmModal);
    confirmCallback = null;
  });

  elements.confirmOkBtn.addEventListener('click', () => {
    closeModal(elements.confirmModal);
    if (confirmCallback) {
      confirmCallback();
      confirmCallback = null;
    }
  });

  // 保存分类
  elements.saveCategoryBtn.addEventListener('click', saveCategory);

  // 保存字段
  elements.saveFieldBtn.addEventListener('click', saveField);

  // 委托事件处理
  elements.categoriesContainer.addEventListener('click', (e) => {
    // 处理气泡点击（浏览模式下填表）
    const tag = e.target.closest('.field-tag');
    if (tag && !isEditMode) {
      const value = tag.dataset.value;
      sendFillMessage(value);
      return;
    }

    // 处理编辑/删除按钮
    const action = e.target.closest('[data-action]')?.dataset.action;
    if (!action) return;

    switch (action) {
      case 'editCategory':
        const editCategoryIndex = parseInt(e.target.closest('[data-action="editCategory"]').dataset.index);
        showCategoryModal(categories[editCategoryIndex]);
        break;
      case 'deleteCategory':
        const deleteCategoryIndex = parseInt(e.target.closest('[data-action="deleteCategory"]').dataset.index);
        deleteCategory(deleteCategoryIndex);
        break;
      case 'addField':
        const addFieldIndex = parseInt(e.target.closest('[data-action="addField"]').dataset.category);
        showFieldModal(addFieldIndex);
        break;
      case 'editField':
        const editCategory = parseInt(e.target.closest('[data-action="editField"]').dataset.category);
        const editField = parseInt(e.target.closest('[data-action="editField"]').dataset.field);
        showFieldModal(editCategory, categories[editCategory].fields[editField]);
        break;
      case 'deleteField':
        const delCategory = parseInt(e.target.closest('[data-action="deleteField"]').dataset.category);
        const delField = parseInt(e.target.closest('[data-action="deleteField"]').dataset.field);
        deleteField(delCategory, delField);
        break;
    }
  });
}

// 初始化
document.addEventListener('DOMContentLoaded', () => {
  loadData();
  setupEventListeners();
});
