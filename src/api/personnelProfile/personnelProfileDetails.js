import request from '@/router/axios'

export const getList = (current, size, params) => {
  return request({
    url: '/api/blade-user/queryUserDetail',
    method: 'get',
    params: {
      ...params,
      current,
      size
    }
  })
}

export const getDetail = (id) => {
  return request({
    url: '/api/blade-user/infoNewEntity',
    method: 'get',
    params: {
      id
    }
  })
}
// 个人档案-项目信息
export const getDetailProjectSub = (params) => {
  return request({
    url: '/api/projectTask/projectTask/selectProjectTaskByUserId',
    method: 'get',
    params: {
      ...params
    }
  })
}






