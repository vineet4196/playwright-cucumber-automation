const version = 'v2'

export const orderEndpoints = {
  order: `${version}/store/order`,
  orderById: (id: number) => `${version}/store/order/${id}`
};