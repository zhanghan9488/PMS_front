import request from '@/router/axios';

export const getRejection = (current, size, params) => {
  return request({
    url: '/api/projectTask/projectTask/rejectionStatistics',
    method: 'get',
    params: {
      ...params,
      current,
      size,
    }
  })
}

export const getAudit = (current, size, params) => {
  return request({
    url: '/api/projectTaskLog/projectTaskLog/pageAllInfo?type=2',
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
    url: '/api/blade-projectask/projectask/detail',
    method: 'get',
    params: {
      id
    }
  })
}

export const remove = (ids) => {
  return request({
    url: '/api/blade-projectask/projectask/remove',
    method: 'post',
    params: {
      ids,
    }
  })
}

export const add = (row) => {
  return request({
    url: '/api/blade-projectask/projectask/submit',
    method: 'post',
    data: row
  })
}

export const update = (row) => {
  return request({
    url: '/api/blade-projectask/projectask/submit',
    method: 'post',
    data: row
  })
}

