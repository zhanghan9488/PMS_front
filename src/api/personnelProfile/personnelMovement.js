import request from '@/router/axios';

export const getList = (params) => {
  return request({
    url: '/api/memberActivation/memberActivation/page',
    method: 'get',
    params: {
      ...params,
    }
  })
}
//获取项目列表
export const getItemList = (params) => {
  return request({
    url: '/api/memberActivation/memberActivation/projectList',
    method: 'get',
    params: {
      ...params,
    }
  })
}
