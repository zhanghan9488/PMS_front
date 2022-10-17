import request from '@/router/axios';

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
