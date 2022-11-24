import request from '@/router/axios';

export const getList = (current, size, params) => {
  return request({
    url: '/api/blade-projectCityManager/projectCityManager/page',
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
    url: '/api/blade-projectCityManager/projectCityManager/detail',
    method: 'get',
    params: {
      id
    }
  })
}

export const remove = (ids) => {
  return request({
    url: '/api/blade-projectCityManager/projectCityManager/remove',
    method: 'post',
    params: {
      ids,
    }
  })
}

export const add = (row) => {
  return request({
    url: '/api/blade-projectCityManager/projectCityManager/submit',
    method: 'post',
    data: row
  })
}

export const update = (row) => {
  return request({
    url: '/api/blade-projectCityManager/projectCityManager/submit',
    method: 'post',
    data: row
  })
}

export const getDetailSave = (row) => {
  return request({
    url: '/api/blade-projectCityManager/projectCityManager/save',
    method: 'post',
    data: row
  })
}

/* 新增成员--左侧树形*/
export const getCityTree = (cityKey) => {
  return request({
    url: '/api/deptUser/queryDeptUser',
    method: 'get',
    params: {
      cityKey: cityKey
    }
  })
}
/* 新增成员--右侧树形已选*/
export const getSelectedCity = (cityKey) => {
  return request({
    url: '/api/blade-projectCityManager/projectCityManager/allCityManager',
    method: 'get',
    params: {
      cityKey: cityKey
    }
  })
}