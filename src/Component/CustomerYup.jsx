import * as yup from "yup";

const  date=new Date();
const age=new Date(date.getFullYear()-18,date.getMonth(),date.getDay());
export const customerSchema = yup.object().shape({
    firstName: yup.string()
        .required("Ad alanı boş geçilemez")
        .min(2, "Ad en az 2 karakter olmalıdır"),

    lastName: yup.string()
        .required("Soyad alanı boş geçilemez")
        .min(2, "Soyad en az 2 karakter olmalıdır"),

    tckn: yup.string()
        .required("TCKN alanı boş geçilemez")
        .length(11, "TCKN 11 haneli olmalıdır")
        .matches(/^[0-9]+$/, "TCKN sadece rakamlardan oluşmalıdır"), 

    birthOfDate: yup.date()
        .required("Doğum tarihi seçilmelidir")
        
        .max(age, "18 Yasından Büyük olunmalıdır !!")
        .typeError("Geçerli bir tarih giriniz")
});