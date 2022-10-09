import request from '@/router/axios';
/*列表*/
export const getList = (current, size, params) => {
  return request({
    url: '',
    method: 'get',
    params: {
      ...params,
      current,
      size,
    }
  })
}
/*详情*/
export const getDetail = (id) => {
  return request({
    url: '/api/blade-system/post/detail',
    method: 'get',
    params: {
      id
    }
  })
}
/*保存*/
export const add = (row) => {
  return request({
    url: '',
    method: 'post',
    data: row
  })
}
/*更新*/
export const update = (row) => {
  return request({
    url: '',
    method: 'post',
    data: row
  })
}
/*删除*/
export const remove = (ids) => {
  return request({
    url: '',
    method: 'post',
    params: {
      ids,
    }
  })
}
