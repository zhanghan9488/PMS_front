import request from '@/router/axios';


//左上
export const queryProjectBasicInfo = (projectId) => {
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
//任务跟踪统计
export const queryAlProjectProgress = (projectId) => {
  return request({
    url: '/api/blade-projectProgress/projectProgress/queryAlProjectProgress',
    method: 'get',
    params:{
      projectId,
    }
  })
}
//右下1  已延迟任务加分页
export const queryCurrentDelayTaskList = (current, size, params) => {
  return request({
    url: '/api/projectTask/projectTask/queryCurrentDelayTaskList',
    method: 'get',
    params: {
      ...params,
      current,
      size
    }
  })
}
//右下2 已延迟里程碑加分页
export const queryCurrentDelayList = (current, size, params) => {
  return request({
    url: '/api/blade-projectMilepost/projectMilepost/queryCurrentDelayList',
    method: 'get',
    params: {
      ...params,
      current,
      size
    }
  })
}
/*
* 项目经理所有任务--zhanghan
* */
export const queryAllTaskList = (current, size, params) => {
  return request({
    url: '/api/projectTask/projectTask/queryAllTaskByProjectId',
    method: 'get',
    params: {
      ...params,
      current,
      size
    }
  })
}
