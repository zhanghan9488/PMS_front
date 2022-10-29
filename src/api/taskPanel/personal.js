import request from '@/router/axios';

export const getList = (params) => {
  return request({
    url: '/api/homepagePersonalCenter/homepage/projectTaskDefer',
    method: 'get',
    params
  })
}
//左上 获取个人主页基本信息
export const queryProjectBasicInfo = (id) => {
  return request({
    url: '/api/homepagePersonalCenter/homepage/projectInfo?id='+id,
    method: 'get',
  })
}
//任务信息查询
export const homepageProjectTask = (current, size, params) => {
  return request({
    url: '/api/homepagePersonalCenter/homepage/projectTask',
    method: 'get',
    params: {
      ...params,
      current,
      size
    }
  })
}
//已延迟任务查询
export const homepageProjectTaskDefer = (current, size, params) => {
  return request({
    url: '/api/homepagePersonalCenter/homepage/projectTaskDefer',
    method: 'get',
    params: {
      ...params,
      current,
      size
    }
  })
}

