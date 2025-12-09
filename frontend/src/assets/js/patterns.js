export const emailPattern = new RegExp(/^([a-z\d.-]+)@([a-z\d-]+)\.([a-z]{2,8})(\.[a-z]{2,8})?$/)
export const passwordPattern = new RegExp(/^.{6,20}$/)
export const namePattern = new RegExp(/^[a-z -]{3,}$/, 'i')
export const phonePattern = new RegExp(/^\d{10,}$/)