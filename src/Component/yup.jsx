import React from 'react'
import * as yups from  'yup' ; 

const date=new Date();
  export  const schema=yups.object().shape({
        plaka:yups.string().matches(/^[0-9]{2}\s[A-Z]{3}\s[0-9]{3}$/,"formata uyumlu değil").required("lutfen bos alan bırakmayın"),
        marka:yups.string().required("lutfen bos alan bırakmayın"),
        model:yups.string().required("lutfen bos alan bırakmayın"),
        yil:yups.number().positive("Üretim yılı Pozitif olmalı").required("lutfen bos alan bırakmayın").moreThan(1900,"Geçersiz yıl").max(date.getFullYear(),"Şuanki Tarihten ilerisi girilemez ."),
        fiyat:yups.number().positive("Fiyat Pozitif olmalı").required("lutfen bos alan bırakmayın"),
        HasarTutarı:yups.number().positive("Hasar tutarı Pozitif olmalı"),
        paraBirimi:yups.string().matches(/^(TRY|EUR|USD)$/,"Lütfen İstenen Para birimlerinden birini giriniz").required("lutfen bos alan bırakmayın"),
        durum:yups.string().matches(/^(Satılık|Satıldı)$/,"Lütfen İstenen Durumlardan birini giriniz").required("lutfen bos alan bırakmayınız")
})

  
  

