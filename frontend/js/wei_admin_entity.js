/*
姓名：魏士博 | 学号：24002060412 |
时间：2026-12-10 | 大模型：Codex
*/

const weiEntityConfig = {
  patients: {
    title: '患者管理',
    description: '维护患者基础信息、诊断、检验指标和风险摘要。',
    active: 'patients',
    label: '患者',
    columns: [['id', '患者编号'], ['name', '姓名'], ['age', '年龄'], ['sex', '性别'], ['conditions', '疾病摘要'], ['riskText', '风险'], ['lastVisit', '最近随访']],
    fields: [
      ['id', '患者编号', 'text', true],
      ['name', '姓名', 'text', true],
      ['age', '年龄', 'number', true],
      ['sex', '性别', 'select', true, ['男', '女']],
      ['region', '地区', 'text', true],
      ['conditions', '疾病摘要', 'textarea', true, null, 'full'],
      ['egfr', 'eGFR', 'number', true],
      ['inr', 'INR', 'number', true],
      ['potassium', '血钾', 'number', true],
      ['hemoglobin', '血红蛋白', 'number', true],
      ['adherence', '依从性', 'number', true],
      ['chiefComplaint', '主诉', 'textarea', true, null, 'full'],
      ['familyName', '家属姓名', 'text', false],
      ['familyRelation', '关系', 'text', false],
      ['familyPhone', '联系电话', 'text', false],
      ['lastVisit', '最近随访', 'date', true],
      ['riskLevel', '风险级别', 'select', true, [
        ['block', '高风险'],
        ['notice', '需关注'],
        ['ok', '低风险']
      ]],
      ['riskText', '风险文字', 'text', true],
      ['riskNotes', '风险摘要', 'textarea', false, null, 'full']
    ]
  },
  drugs: {
    title: '药物管理',
    description: '维护药物名称、类别、常用剂量与风险提示。',
    active: 'drugs',
    label: '药物',
    columns: [['id', '药物编号'], ['name', '名称'], ['className', '类别'], ['usualDose', '常用用法'], ['riskTags', '风险标签']],
    fields: [
      ['id', '药物编号', 'text', true],
      ['name', '名称', 'text', true],
      ['aliases', '别名', 'text', false],
      ['className', '类别', 'text', true],
      ['indications', '适应证', 'textarea', false, null, 'full'],
      ['usualDose', '常用用法', 'text', true],
      ['elderlyCaution', '老年注意', 'textarea', false, null, 'full'],
      ['renalNote', '肾功能注意', 'textarea', false, null, 'full'],
      ['monitoring', '监测项目', 'text', false],
      ['riskTags', '风险标签', 'text', false]
    ]
  },
  evidence: {
    title: '证据管理',
    description: '维护循证文档、分类、来源、证据等级与关联规则。',
    active: 'evidence',
    label: '证据',
    columns: [['id', '证据编号'], ['title', '标题'], ['category', '分类'], ['source', '来源'], ['level', '等级'], ['refs', '引用数']],
    fields: [
      ['id', '证据编号', 'text', true],
      ['title', '标题', 'text', true],
      ['category', '分类', 'text', true],
      ['summary', '摘要', 'textarea', true, null, 'full'],
      ['source', '来源', 'text', true],
      ['level', '证据等级', 'text', true],
      ['refs', '引用数', 'number', false],
      ['rule', '关联规则', 'text', false],
      ['content', '正文', 'textarea', true, null, 'full']
    ]
  }
};

let weiEntityState = { entity: '', page: 1, kw: '' };

document.addEventListener('DOMContentLoaded', () => {
  if (!weiAdmin.guard()) return;
  const entity = document.body.dataset.adminEntity;
  const config = weiEntityConfig[entity];
  if (!config) return;
  weiEntityState.entity = entity;
  const content = weiAdmin.shell(config.active, config.title, config.description, `<button class="wei-btn wei-btn-primary" id="wei-entity-add" type="button">${Wei.icon('plus')}新增${config.label}</button>`);
  content.innerHTML = '<div class="wei-loading-block">正在读取管理数据…</div>';
  document.querySelector('#wei-entity-add').addEventListener('click', () => weiOpenForm(null));
  weiLoadEntity(content);
});

async function weiLoadEntity(content = document.querySelector('#wei-admin-page-content')) {
  const config = weiEntityConfig[weiEntityState.entity];
  try {
    const data = await Wei.api(`/admin/${weiEntityState.entity}?page=${weiEntityState.page}&size=8&kw=${encodeURIComponent(weiEntityState.kw)}`);
    content.innerHTML = `
      <div class="wei-toolbar"><label class="wei-search-box">${Wei.icon('search')}<input class="wei-input" id="wei-entity-search" type="search" value="${Wei.escape(weiEntityState.kw)}" placeholder="搜索${config.label}…"></label><button class="wei-btn wei-btn-ghost" id="wei-entity-search-btn" type="button">搜索</button></div>
      <div class="wei-panel"><div class="wei-admin-table-head"><div><div class="wei-h3">${config.title}列表</div><div class="wei-tiny wei-muted wei-mt-4">接口返回 ${data.total} 条数据</div></div><span class="wei-tag">需管理员 token</span></div><div class="wei-table-scroll"><table class="wei-data-table"><thead><tr>${config.columns.map(([, label]) => `<th>${label}</th>`).join('')}<th>操作</th></tr></thead><tbody id="wei-entity-rows"></tbody></table></div><div id="wei-entity-pagination"></div></div>`;
    document.querySelector('#wei-entity-rows').innerHTML = data.list.length ? data.list.map(row => `<tr>${config.columns.map(([key]) => `<td>${weiRenderCell(key, row[key])}</td>`).join('')}<td><div class="wei-admin-action-group"><button class="wei-text-btn" data-edit="${Wei.escape(row.id)}">${Wei.icon('edit', 'icon-sm')}编辑</button><button class="wei-text-btn wei-danger-text" data-delete="${Wei.escape(row.id)}">${Wei.icon('trash', 'icon-sm')}删除</button></div></td></tr>`).join('') : `<tr><td colspan="${config.columns.length + 1}">没有找到数据</td></tr>`;
    document.querySelector('#wei-entity-pagination').append(weiAdmin.pagination(data, page => {
      weiEntityState.page = page;
      weiLoadEntity(content);
    }));
    const weiDoSearch = () => {
      weiEntityState.kw = document.querySelector('#wei-entity-search').value.trim();
      weiEntityState.page = 1;
      weiLoadEntity(content);
    };
    document.querySelector('#wei-entity-search-btn').addEventListener('click', weiDoSearch);
    const searchInput = document.querySelector('#wei-entity-search');
    let searchTimer;
    searchInput.addEventListener('input', () => {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => {
        if (searchInput.value.trim() !== weiEntityState.kw) weiDoSearch();
      }, 350);
    });
    searchInput.addEventListener('keydown', event => {
      if (event.key === 'Enter') weiDoSearch();
    });
    document.querySelectorAll('[data-edit]').forEach(button => button.addEventListener('click', () => {
      const row = data.list.find(item => item.id === button.dataset.edit);
      weiOpenForm(row);
    }));
    document.querySelectorAll('[data-delete]').forEach(button => button.addEventListener('click', () => weiDeleteRow(button.dataset.delete, content)));
  } catch (error) {
    content.innerHTML = `<div class="wei-empty-block">${Wei.escape(error.message)}</div>`;
  }
}

function weiRenderCell(key, value) {
  if (key === 'riskText') {
    const level = String(value).includes('高') ? 'block' : String(value).includes('关注') ? 'notice' : 'ok';
    return Wei.riskBadge(level, value);
  }
  if (key === 'lastVisit') return Wei.date(value);
  return Wei.escape(String(value ?? ''));
}

function weiOpenForm(row) {
  const config = weiEntityConfig[weiEntityState.entity];
  let mask = document.querySelector('#wei-entity-modal');
  if (!mask) {
    mask = document.createElement('div');
    mask.id = 'wei-entity-modal';
    mask.className = 'wei-modal-mask';
    document.body.append(mask);
  }
  weiModalReturnFocus = document.activeElement;
  mask.innerHTML = `<form class="wei-modal wei-admin-modal-form"><div class="wei-modal-head"><div class="wei-h3">${row ? '编辑' : '新增'}${config.label}</div><button class="wei-text-btn" type="button" data-close>关闭</button></div><div class="wei-modal-body"><div class="wei-form-grid">${config.fields.map(field => weiRenderField(field, row)).join('')}</div></div><div class="wei-modal-foot"><button class="wei-btn wei-btn-ghost" type="button" data-close>取消</button><button class="wei-btn wei-btn-primary" type="submit">保存</button></div></form>`;
  mask.setAttribute('role', 'dialog');
  mask.setAttribute('aria-modal', 'true');
  mask.setAttribute('aria-label', `${row ? '编辑' : '新增'}${config.label}`);
  mask.classList.add('wei-open');
  document.body.classList.add('wei-modal-open');
  mask.querySelectorAll('[data-close]').forEach(button => button.addEventListener('click', () => weiCloseForm(mask)));
  mask.onclick = event => {
    if (event.target === mask) weiCloseForm(mask);
  };
  mask.onkeydown = event => {
    if (event.key === 'Escape') weiCloseForm(mask);
  };
  requestAnimationFrame(() => mask.querySelector('input, select, textarea')?.focus());
  mask.querySelector('form').addEventListener('submit', async event => {
    event.preventDefault();
    const body = Object.fromEntries(new FormData(event.currentTarget));
    try {
      if (row) {
        await Wei.api(`/admin/${weiEntityState.entity}/${encodeURIComponent(row.id)}`, { method: 'PUT', body });
        Wei.toast('更新成功');
      } else {
        await Wei.api(`/admin/${weiEntityState.entity}`, { method: 'POST', body });
        Wei.toast('新增成功');
      }
      weiCloseForm(mask);
      weiLoadEntity();
    } catch (error) {
      Wei.toast(error.message, 'error');
    }
  });
}

let weiModalReturnFocus = null;

function weiCloseForm(mask) {
  mask.classList.remove('wei-open');
  document.body.classList.remove('wei-modal-open');
  if (weiModalReturnFocus?.isConnected) weiModalReturnFocus.focus();
  weiModalReturnFocus = null;
}

function weiRenderField([key, label, type, required, options, extra = ''], row) {
  const value = row?.[key] ?? '';
  const weiExtra = extra ? `wei-${extra}` : '';
  if (type === 'textarea') {
    return `<div class="${weiExtra}"><label>${label}</label><textarea name="${key}" ${required ? 'required' : ''}>${Wei.escape(value)}</textarea></div>`;
  }
  if (type === 'select') {
    return `<div class="${weiExtra}"><label>${label}</label><select class="wei-select" name="${key}" ${required ? 'required' : ''} style="width:100%">${options.map(option => {
      const optionValue = Array.isArray(option) ? option[0] : option;
      const optionLabel = Array.isArray(option) ? option[1] : option;
      return `<option value="${Wei.escape(optionValue)}" ${String(value) === String(optionValue) ? 'selected' : ''}>${Wei.escape(optionLabel)}</option>`;
    }).join('')}</select></div>`;
  }
  return `<div class="${weiExtra}"><label>${label}</label><input class="wei-input" name="${key}" type="${type}" value="${Wei.escape(value)}" ${required ? 'required' : ''} ${row && key === 'id' ? 'readonly' : ''}></div>`;
}

async function weiDeleteRow(id, content) {
  if (!confirm(`确定删除 ${id} 吗？`)) return;
  try {
    await Wei.api(`/admin/${weiEntityState.entity}/${encodeURIComponent(id)}`, { method: 'DELETE' });
    Wei.toast('删除成功');
    weiLoadEntity(content);
  } catch (error) {
    Wei.toast(error.message, 'error');
  }
}

