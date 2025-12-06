import * as yup from "yup"

export const schema=yup.object().shape({

     username:yup.string().required("username alanı bos gecilemez "),

     password:yup.string().required("password alanı bos gecilemez !!"),

});