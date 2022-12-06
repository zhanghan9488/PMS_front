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
//左上 获取绩效统计
export const getPerformanceStatistics = (queryStartDate,queryEndDate,queryProjectId) => {
  return request({
    url: '/api/blade-taskWorkload/taskWorkload/queryUserWorkloadByPersonal',
    method: 'get',
    params: {
      queryStartDate,
      queryEndDate,
      queryProjectId
    }
  })
}
//右上角的驳回
// projectTask/projectTask/rejectionStatisticsByPersonal
export const getRejectList = (queryStartDate,queryEndDate,queryProjectId) => {
  return request({
    url: '/api/projectTask/projectTask/rejectionStatisticsByPersonal',
    method: 'get',
    params: {
      queryStartDate,
      queryEndDate,
      queryProjectId
    }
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
/* 新增成员--右侧树形已选*/
export const getSelectedPersonnel = (projectId) => {
  return request({
    url: '/api/blade-projectMember/projectMember/allMemberList',
    method: 'get',
    params: {
      projectId: projectId
    }
  })
}
//我的缺陷
export const getmyDefectList = (current, size, params) => {
  return request({
    url: '/api/blade-projectDefect/projectDefect/myDefect',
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
//修改
export const defectUpdate = (row) => {
  return request({
    url: '/api/blade-projectDefect/projectDefect/dealDefect',
    method: 'post',
    data: row
  })
}
