import request from '@/router/axios'
/* 列表*/
export const getList = (current, size, params) => {
  return request({
    url: '/api/blade-projectMember/projectMember/page',
    method: 'get',
    params: {
      ...params,
      current,
      size
    }
  })
}
/* 详情*/
export const getDetail = (id) => {
  return request({
    url: '/api/blade-system/post/detail',
    method: 'get',
    params: {
      id
    }
  })
}
/* 保存*/
export const add = (row) => {
  return request({
    url: '',
    method: 'post',
    data: row
  })
}
/* 更新*/
export const update = (row) => {
  return request({
    url: '',
    method: 'post',
    data: row
  })
}
/* 删除*/
export const remove = (projectId, userId) => {
  return request({
    url: '/api/blade-projectMember/projectMember/removeProjectMember',
    method: 'post',
    params: {
      projectId: projectId,
      userId: userId
    }
  })
}
/* 新增成员--左侧树形*/
export const getPersonnelTree = (projectId) => {
  return request({
    url: '/api/deptUser/queryDeptUserVo',
    method: 'get',
    params: {
      projectId: projectId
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
/* 新增成员--保存*/
export const personnelSave = (data) => {
  return request({
    url: '/api/blade-projectMember/projectMember/saveProjectMemberBatch',
    method: 'post',
    data: data
  })
}
