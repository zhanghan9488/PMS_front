import request from '@/router/axios'

export const getList = (current, size, params) => {
  return request({
    // url: '/api/material/material/page',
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
export const remove = (ids) => {
  return request({
    url: '/api/material/material/remove',
    method: 'post',
    params: {
      ids
    }
  })
}

export const add = (row) => {
  return request({
    // url: '/api/material/material/submit',
    method: 'post',
    data: row
  })
}

export const update = (row) => {
  return request({
    // url: '/api/material/material/submit',
    method: 'post',
    data: row
  })
}

// 项目立项部分接口
// 添加立项
export const saveProjectApproval = (row) => {
  return request({
    url: '/api/blade-projectInitiation/projectInitiation/saveProjectApproval',
    method: 'post',
    data: row
  })
}
// 根据项目id查询立项信息
export const getInitInfoSelectById = (projectId) => {
  return request({
    url: '/api/blade-projectInitiation/projectInitiation/selectById',
    method: 'post',
    params: {
      projectId
    }
  })
}

