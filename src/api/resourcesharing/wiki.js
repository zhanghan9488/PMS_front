import request from '@/router/axios';

export const getList = (current, size, params) => {
  return request({
    url: '/api/wiki/attachment/list',
    method: 'get',
    params: {
      ...params,
      current,
      size,
    }
  })
}

export const getUpload = (id) => {
  return request({
    url: '/api//wiki/attachment/download',
    method: 'get',
    responseType: 'blob',
    params: {
      id
    }
  })
}
export const UploadFile = (data, onUploadProgress) => {
  return request({
    url: '/api/blade-resource/oss/endpoint/put-file-attach',
    method: 'post',
    timeout: 60 * 60 * 10000,
    data:data,
    onUploadProgress
  })
}
