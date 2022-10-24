import request from '@/router/axios'

export const getList = (current, size, params) => {
  return request({
    url: '/api/blade-projectInfo/projectInfo/page',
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
    url: '/api/blade-projectInfo/projectInfo/detail',
    method: 'get',
    params: {
      id
    }
  })
}

export const remove = (ids) => {
  return request({
    url: '/api/blade-projectInfo/projectInfo/remove',
    method: 'post',
    params: {
      ids
    }
  })
}

export const add = (row) => {
  return request({
    url: '/api/blade-projectInfo/projectInfo/save',
    method: 'post',
    data: row
  })
}

export const update = (row) => {
  return request({
    url: '/api/blade-projectInfo/projectInfo/submit',
    method: 'post',
    data: row
  })
}

// 项目立项部分接口 -----ftt--start----------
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
    method: 'get',
    params: {
      projectId
    }
  })
}
// 项目立项部分接口 ----ftt--- end ----------

/* 项目选择项 ---zhanghan-----*/
export const getProjectOption = (current, size, params) => {
  return request({
    //  url: '/api/blade-projectInfo/projectInfo/projectId',
    url: '/api/blade-projectInfo/projectInfo/myLastProject',
    method: 'get',
    params: {
      ...params,
      current,
      size
    }
  })
}
