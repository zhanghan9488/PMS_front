import request from '@/router/axios';

export const getList = (current, size, params) => {
  return request({
    url: '/api/projectRisk/projectRisk/page',
    method: 'get',
    params: {
      ...params,
      current,
      size,
    }
  })
}
//风险跟踪查询
export const getRiskTracking= (riskId) => {
  return request({
    url: '/api/projectRiskLog/projectRiskLog/page',
    method: 'get',
    params: {
      riskId
    }
  })
}

export const getDetail = (id) => {
  return request({
    url: '/api/projectRisk/projectRisk/detail',
    method: 'get',
    params: {
      id
    }
  })
}

export const remove = (ids) => {
  return request({
    url: '/api/projectRisk/projectRisk/remove',
    method: 'post',
    params: {
      ids,
    }
  })
}

export const add = (row) => {
  return request({
    url: '/api/projectRisk/projectRisk/submit',
    method: 'post',
    data: row
  })
}

export const update = (row) => {
  return request({
    url: '/api/projectRisk/projectRisk/submit',
    method: 'post',
    data: row
  })
}

