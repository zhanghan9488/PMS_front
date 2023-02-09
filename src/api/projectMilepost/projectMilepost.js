import request from '@/router/axios';

export const getList = (current, size, params) => {
  return request({
    url: '/api/blade-projectMilepost/projectMilepost/page',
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
    url: '/api/blade-projectMilepost/projectMilepost/detail',
    method: 'get',
    params: {
      id
    }
  })
}

export const remove = (ids) => {
  return request({
    url: '/api/blade-projectMilepost/projectMilepost/remove',
    method: 'post',
    params: {
      ids,
    }
  })
}

export const add = (row) => {
  return request({
    url: '/api/blade-projectMilepost/projectMilepost/submit',
    method: 'post',
    data: row
  })
}

export const update = (row) => {
  return request({
    url: '/api/blade-projectMilepost/projectMilepost/submit',
    method: 'post',
    data: row
  })
}
export const getMilepostOption = (current, size, params) => {
  return request({
    url: '/api/blade-projectMilepost/projectMilepost/page',
    method: 'get',
    params: {
      ...params,
      current,
      size,
    }
  })
}
