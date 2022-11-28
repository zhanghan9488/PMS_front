import request from '@/router/axios'
/* 列表*/
export const getList = (current, size, params) => {
  return request({
    url: '/api/blade-projectDefect/projectDefect/page',
    method: 'get',
    params: {
      ...params,
      current,
      size
    }
  })
}
/* 详情*/
export const getDetail = (id) => {
  return request({
    url: '/api/blade-projectDefect/projectDefect/detail',
    method: 'get',
    params: {
      id
    }
  })
}
/* 保存*/
export const add = (row) => {
  return request({
    url: '/api/blade-projectDefect/projectDefect/save',
    method: 'post',
    data: row
  })
}
/* 更新*/
export const update = (row) => {
  return request({
    url: '/api/blade-projectDefect/projectDefect/update',
    method: 'post',
    data: row
  })
}
/* 作废*/
export const toVoid = (id) => {
  return request({
    url: '/api/blade-projectDefect/projectDefect/invalid',
    method: 'post',
    params: {
      id
    }
  })
}
export const defectLog = (current, size, descs, defectId) => {
  return request({
    url: '/api/blade-projectDefectLog/projectDefectLog/list',
    method: 'get',
    params: {
      defectId,
      current,
      size,
      descs
    }
  })
}
