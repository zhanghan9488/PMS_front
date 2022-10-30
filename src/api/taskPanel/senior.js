import request from '@/router/axios';

// 所有项目
export const getAllProjectList = (params) => {
  return request({
    url: '/api/blade-projectInfo/projectInfo/page',
    method: 'get',
    params
  })
}
// 星标项目
export const getStarProjectList = () => {
  return request({
    url: '/api/blade-projectInfo/projectInfo/getAllStarProject',
    method: 'get'
  })
}
// 是否设置星标项目
export const getSetStar = (data) => {
  return request({
    url: '/api/blade-projectInfo/projectInfo/update',
    method: 'get',
    data: data
  })
}
// 人员概览
export const getPersonalOverview = () => {
  return request({
    url: '/api/taskPanel/queryDignitaryPersonalOverview',
    method: 'get'
  })
}
