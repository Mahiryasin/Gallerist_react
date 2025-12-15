import React, { useEffect, useState } from 'react'
import "../Css/İlanDetails.css" // Tasarımın birebir aynı olması için aynı CSS dosyasını kullanıyoruz
import { useParams } from 'react-router';
import { useSelector } from 'react-redux'

function SaledDetails() {
    const params = useParams();

    
    const data = useSelector((store) => store.satis.info_array);

    const [car_details, set_car_details] = useState(null);
    const [image_path, set_image_path] = useState(null);

    useEffect(() => {
        if (data && data.length > 0) {
            const foundCar = data.find(key => key.carId == params.id);
            if (foundCar) {
                set_car_details(foundCar);
            }
        }
    }, [data, params.id]);

    useEffect(() => {
        if (car_details != null) {
           
            const resimYolu = `/${car_details.imageUrl}`
            set_image_path(resimYolu);
        }
    }, [car_details])

    return (
        <div className='ilanDetails'>
            <div className='ilanDetails-Container'>
                <img src={image_path} alt="Araç Görseli"></img>
                <div className='info-contanier'>
                    {car_details ? (
                        <>
                            <h2 style={{ textAlign: 'center', fontSize: "30px", padding: "20px" }}>Araç Bilgileri</h2>

                            <div className='ilan-card-details-price'>
                                <span style={{ fontWeight: 'bold' }}>Fiyat :</span>
                                <span>{car_details.price + "  " + car_details.currencyCode}</span>
                            </div>

                            <div className='ilan-card-details1'>
                                <span style={{ fontWeight: 'bold' }}>Marka :</span>
                                <span>{car_details.brand}</span>
                            </div>

                            <div className='ilan-card-details1'>
                                <span style={{ fontWeight: 'bold' }}>Model :</span>
                                <span>{car_details.model}</span>
                            </div>

                            <div className='ilan-card-details1'>
                                <span style={{ fontWeight: 'bold' }}>Yıl :</span>
                                <span>{car_details.productionYear}</span>
                            </div>

                            <div className='ilan-card-details1'>
                                <span style={{ fontWeight: 'bold' }}>Durum :</span>
                                <span>{car_details.statusCode}</span>
                            </div>

                            <div className='ilan-card-details1'>
                                <span style={{ fontWeight: 'bold' }}>Hasar Tutarı :</span>
                                <span>{car_details.damagePrice}</span>
                            </div>
                            <div className='ilan-card-details1'>
                                <span style={{ fontWeight: 'bold' }}>Plaka :</span>
                                <span>{car_details.plaka}</span>
                            </div>
                         
                            <div className='ilan-card-details1'>
                                <span style={{ fontWeight: 'bold' }}>Satıcı :</span>
                                <span>{car_details.galleristFirstName} {car_details.galleristLastName}</span>
                            </div>

                        </>
                    ) : (
                        <p style={{ textAlign: 'center', color: 'white' }}>Araç bilgileri yükleniyor...</p>
                    )}
                </div>
            </div>
        </div>
    )
}

export default SaledDetails