import request from '@/router/axios';

export const getList = (current, size, params) => {
  return request({
    url: '/api/wiki/attachment/list',
    method: 'get',
    params: {
      ...params,
      current,
      size,
    }
  })
}

export const getUpload = (id) => {
  return request({
    url: '/api//wiki/attachment/download',
    method: 'get',
    responseType: 'blob',
    params: {
      id
    }
  })
}

