import request from '@/router/axios';

export const getList = (current, size, params) => {
  return request({
    url: '/api/blade-projectInfo/projectInfo/page',
    method: 'get',
    params: {
      ...params,
      current,
      size,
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
      ids,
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
<<<<<<< HEAD
=======




//项目立项部分接口 -------start----------
//添加立项
export const saveProjectApproval = (row) => {
  return request({
    url: '/api/blade-projectInitiation/projectInitiation/saveProjectApproval',
    method: 'post',
    data: row
  })
}
//根据项目id查询立项信息
export const getInitInfoSelectById = (obj) => {
  return request({
    url: '/api/blade-projectInitiation/projectInitiation/selectById',
    method: 'post',
    data: obj,
  })
}
//项目立项部分接口 ------- end ----------
>>>>>>> e65047fc7e6dae48f9d3b93d617114fcfbd0e3ea
