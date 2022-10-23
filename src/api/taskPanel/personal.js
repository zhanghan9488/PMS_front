import request from '@/router/axios';

export const getList = (params) => {
  return request({
    url: '/api/homepagePersonalCenter/homepage/projectTaskDefer',
    method: 'get',
    params
  })
}