export default {
  mock: {
    // 本地mock数据
    API: '',
  },
  development: {
    // 开发环境接口请求
    API: 'https://1257786608-f43a33wglv.ap-guangzhou.tencentscf.com',
  },
  test: {
    // 测试环境接口地址
    API: 'https://1257786608-f43a33wglv.ap-guangzhou.tencentscf.com',
  },
  release: {
    // 正式环境接口地址
    API: 'https://1257786608-c2bvwjpbxx.ap-guangzhou.tencentscf.com',
  },
  site: {
    // TDesign部署特殊需要 与release功能一致
    API: 'https://1257786608-c2bvwjpbxx.ap-guangzhou.tencentscf.com',
  },
};
