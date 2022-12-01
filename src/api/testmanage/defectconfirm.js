import request from '@/router/axios'
/* 列表*/
export const getList = (current, size, params) => {
  return request({
    url: '/api/blade-projectDefect/projectDefect/queryDefectConfirm',
    method: 'get',
    params: {
      ...params,
      current,
      size
    }
  })
}
/* 确认*/
export const update = (row) => {
  return request({
    url: '/api/blade-projectDefect/projectDefect/confirmDefect',
    method: 'post',
    data: row
  })
}
