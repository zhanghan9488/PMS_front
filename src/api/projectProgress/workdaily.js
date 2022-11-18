import request from '@/router/axios'

export const getListData = (current, size, params) => {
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
