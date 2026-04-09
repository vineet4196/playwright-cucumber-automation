const version = 'v2'

export const petEndpoints = {
  pet: `${version}/pet`,
  petById: (id: number) => `${version}/pet/${id}`
};