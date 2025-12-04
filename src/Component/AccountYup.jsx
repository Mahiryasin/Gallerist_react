import * as yup from "yup"
import React from 'react'

export const shcema=yup.object().shape({
    accountNo:yup.string().required("Bos gecilemez"),
    iban:yup.string().required("Bos gecilemez").length(26,"İban 26 haneli olmalıdır !!"),
    amount:yup.number("Sadece rakam girilebilir").required("Bos gecilemez"),
    currencyCode:yup.string().required("Bos gecilemez").matches(/^(TRY|EUR|USD)$/,"uygun para birimlerinden birini giriniz")

})