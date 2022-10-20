import request from '@/router/axios';


//左上
export const getUpleft = (projectId) => {
  return request({
    url: '/api/taskPanel/queryProjectBasicInfo',
    method: 'get',
    params:{
      projectId,
    }
  })
}
//右上
export const getUpRight = (projectId) => {
  return request({
    url: '/api/taskPanel/queryManagerProjectDetail',
    method: 'get',
    params:{
      projectId,
    }
  })
}
//左下
export const getLeftLower = (projectId) => {
  return request({
    url: '/api/taskPanel/queryTaskAccomplishInfo',
    method: 'get',
    params:{
      projectId,
    }
  })
}
//右下1
export const getRightLowerOne = (projectId) => {
  return request({
    url: '/api/projectTask/projectTask/queryCurrentDelayTaskList',
    method: 'get',
    params:{
      projectId,
    }
  })
}
//右下2
export const getRightLowerTwo = (projectId) => {
  return request({
    url: '/api/blade-projectMilepost/projectMilepost/queryCurrentDelayList',
    method: 'get',
    params:{
      projectId,
    }
  })
}