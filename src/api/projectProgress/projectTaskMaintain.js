import request from '@/router/axios'

/* 树形列表*/
export const getTreeList = (current, size, params) => {
  return request({
    url: '',
    method: 'get',
    params: {
      ...params,
      current,
      size
    }
  })
}
/* 任务详情查看*/
export const getProjectDetail = (params) => {
  return request({
    url: '',
    method: 'get',
    params: {
      ...params
    }
  })
}
/* 任务新增*/
export const add = (params) => {
  return request({
    url: '',
    method: 'get',
    params: {
      ...params
    }
  })
}
/* 任务更新*/
export const update = (params) => {
  return request({
    url: '',
    method: 'get',
    params: {
      ...params
    }
  })
}
/* 模板下载*/
export const templateBlob = (params) => {
  return request({
    url: '',
    method: 'get',
    params: {
      ...params
    }
  })
}
/* 模板下载*/
export const exportBlob = (params) => {
  return request({
    url: '',
    method: 'get',
    params: {
      ...params
    }
  })
}
