import React from 'react'
import * as yups from  'yup'

export const schema=yups.object().shape({
    city:yups.string().required("Sehir alanı Bos birakilamaz").max(20,"maksimum 20 karakter olabilir"),
    district:yups.string().required(" İlçe Bos birakilamaz").max(20,"maksimum 20 karakter olabilir"),
    neighbourd:yups.string().required("Mahalle alanı Bos birakilamaz").max(20,"maksimum 20 karakter olabilir"),
    street:yups.string().required("Cadde alanı Bos birakilamaz").max(40,"maksimum 40 karakter olabilir"),
})




