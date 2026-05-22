
import appointment_img from './appointment_img.png';
import header_img from './header_img.png';
import group_profiles from './group_profiles.png';
import profile_pic from './profile_pic.png';
import contact_image from './contact_image.png';
import about_image from './about_image.png';
import logo from './logo.svg';
import dropdown_icon from './dropdown_icon.svg';
import menu_icon from './menu_icon.svg';
import cross_icon from './cross_icon.png';
import chats_icon from './chats_icon.svg';
import verified_icon from './verified_icon.svg';
import arrow_icon from './arrow_icon.svg';
import info_icon from './info_icon.svg';
import upload_icon from './upload_icon.png';
import stripe_logo from './stripe_logo.png';
import razorpay_logo from './razorpay_logo.png';


import doc1 from './doc1.png';
import doc2 from './doc2.png';
import doc3 from './doc3.png';
import doc4 from './doc4.png';
import doc5 from './doc5.png';
import doc6 from './doc6.png';
import doc7 from './doc7.png';
import doc8 from './doc8.png';
import doc9 from './doc9.png';
import doc10 from './doc10.png';
import doc11 from './doc11.png';
import doc12 from './doc12.png';
import doc13 from './doc13.png';
import doc14 from './doc14.png';
import doc15 from './doc15.png';


import Dermatologist from './Dermatologist.svg';
import Gastroenterologist from './Gastroenterologist.svg';
import General_physician from './General_physician.svg';
import Gynecologist from './Gynecologist.svg';
import Neurologist from './Neurologist.svg';
import Pediatrician from './Pediatricians.svg';




export const assets = {
    appointment_img,
    header_img,
    group_profiles,
    logo,
    chats_icon,
    verified_icon,
    info_icon,
    profile_pic,
    arrow_icon,
    contact_image,
    about_image,
    menu_icon,
    cross_icon,
    dropdown_icon,
    upload_icon,
    stripe_logo,
    razorpay_logo,
};


export const specialityData = [
    { speciality: 'General physician', image: General_physician },
    { speciality: 'Gynecologist', image: Gynecologist },
    { speciality: 'Dermatologist', image: Dermatologist },
    { speciality: 'Pediatrician', image: Pediatrician },
    { speciality: 'Neurologist', image: Neurologist },
    { speciality: 'Gastroenterologist', image: Gastroenterologist },
];


export const doctors = [
    {
        _id: 'doc1',
        name: 'Dr. Richard James',
        email: 'richard@gmail.com',
        password: '123456',
        image: doc1,
        speciality: 'General physician',
        degree: 'MBBS',
        experience: '4 Years',
        about: 'Dr. Richard James is a dedicated General Physician known for his patient-centered approach.',
        fees: 50,
        address: { line1: '17th Cross, Richmond', line2: 'Circle, Ring Road, London' }
    },
    {
        _id: 'doc2',
        name: 'Dr. Emily Larson',
        email: 'emily@gmail.com',
        password: '123456',
        image: doc2,
        speciality: 'Gynecologist',
        degree: 'MBBS',
        experience: '3 Years',
        about: 'Dr. Emily Larson specializes in prenatal care, reproductive health, and women’s wellness.',
        fees: 60,
        address: { line1: '27th Cross, Richmond', line2: 'Circle, Ring Road, London' }
    },
    {
        _id: 'doc3',
        name: 'Dr. Peter Parker',
        email: 'peter@gmail.com',
        password: '123456',
        image: doc3,
        speciality: 'Dermatologist',
        degree: 'MBBS',
        experience: '1 Year',
        about: 'Dr. Peter Parker is a Dermatologist with expertise in acne, skin infections, and cosmetic dermatology.',
        fees: 30,
        address: { line1: '37th Cross, Richmond', line2: 'Circle, Ring Road, London' }
    },
    {
        _id: 'doc4',
        name: 'Dr. Christopher Lee',
        email: 'lee@gmail.com',
        password: '123456',
        image: doc4,
        speciality: 'Pediatrician',
        degree: 'MBBS',
        experience: '2 Years',
        about: 'Dr. Christopher Lee is a compassionate Pediatrician helping children grow healthy.',
        fees: 40,
        address: { line1: '47th Cross, Richmond', line2: 'Circle, Ring Road, London' }
    },
    {
        _id: 'doc5',
        name: 'Dr. Jennifer Garcia',
        email: 'jennifer@gmail.com',
        password: '123456',
        image: doc5,
        speciality: 'Neurologist',
        degree: 'MBBS',
        experience: '4 Years',
        about: 'Dr. Jennifer Garcia specializes in brain health, migraine care, and neurological disorders.',
        fees: 50,
        address: { line1: '57th Cross, Richmond', line2: 'Circle, Ring Road, London' }
    },
    {
        _id: 'doc6',
        name: 'Dr. Andrew Williams',
        email: 'andrew@gmail.com',
        password: '123456',
        image: doc6,
        speciality: 'Neurologist',
        degree: 'MBBS',
        experience: '4 Years',
        about: 'Expert in chronic neurological conditions and stroke recovery.',
        fees: 50,
        address: { line1: '57th Cross, Richmond', line2: 'Circle, Ring Road, London' }
    },
    {
        _id: 'doc7',
        name: 'Dr. Christopher Davis',
        email: 'davis@gmail.com',
        password: '123456',
        image: doc7,
        speciality: 'General physician',
        degree: 'MBBS',
        experience: '4 Years',
        about: 'Focuses on preventive care, diagnosis, and long-term patient wellness.',
        fees: 50,
        address: { line1: '17th Cross, Richmond', line2: 'Circle, Ring Road, London' }
    },
    {
        _id: 'doc8',
        name: 'Dr. Timothy White',
        email: 'timothy@gmail.com',
        password: '123456',
        image: doc8,
        speciality: 'Gynecologist',
        degree: 'MBBS',
        experience: '3 Years',
        about: 'Specialist in hormones, pregnancy, and fertility guidance.',
        fees: 60,
        address: { line1: '27th Cross, Richmond', line2: 'Circle, Ring Road, London' }
    },
    {
        _id: 'doc9',
        name: 'Dr. Ava Mitchell',
        email: 'ava@gmail.com',
        password: '123456',
        image: doc9,
        speciality: 'Dermatologist',
        degree: 'MBBS',
        experience: '1 Year',
        about: 'Expert in modern dermatology, eczema, and cosmetic skincare.',
        fees: 30,
        address: { line1: '37th Cross, Richmond', line2: 'Circle, Ring Road, London' }
    },
    {
        _id: 'doc10',
        name: 'Dr. Jeffrey King',
        email: 'jeffrey@gmail.com',
        password: '123456',
        image: doc10,
        speciality: 'Pediatrician',
        degree: 'MBBS',
        experience: '2 Years',
        about: 'Pediatric expert focused on children’s growth, nutrition, and wellness.',
        fees: 40,
        address: { line1: '47th Cross, Richmond', line2: 'Circle, Ring Road, London' }
    },
    {
        _id: 'doc11',
        name: 'Dr. Zoe Kelly',
        email: 'zoe@gmail.com',
        password: '123456',
        image: doc11,
        speciality: 'Neurologist',
        degree: 'MBBS',
        experience: '4 Years',
        about: 'Diagnoses and treats epilepsy, migraines, and nerve disorders.',
        fees: 50,
        address: { line1: '57th Cross, Richmond', line2: 'Circle, Ring Road, London' }
    },
    {
        _id: 'doc12',
        name: 'Dr. Patrick Harris',
        email: 'patrick@gmail.com',
        password: '123456',
        image: doc12,
        speciality: 'Neurologist',
        degree: 'MBBS',
        experience: '4 Years',
        about: 'Specializes in neuro-rehabilitation and advanced neurological care.',
        fees: 50,
        address: { line1: '57th Cross, Richmond', line2: 'Circle, Ring Road, London' }
    },
    {
        _id: 'doc13',
        name: 'Dr. Chloe Evans',
        email: 'chloe@gmail.com',
        password: '123456',
        image: doc13,
        speciality: 'General physician',
        degree: 'MBBS',
        experience: '4 Years',
        about: 'Promotes preventive lifestyle and chronic disease management.',
        fees: 50,
        address: { line1: '17th Cross, Richmond', line2: 'Circle, Ring Road, London' }
    },
    {
        _id: 'doc14',
        name: 'Dr. Ryan Martinez',
        email: 'ryan@gmail.com',
        password: '123456',
        image: doc14,
        speciality: 'Gynecologist',
        degree: 'MBBS',
        experience: '3 Years',
        about: 'Expert in reproductive health, pregnancy, and surgical procedures.',
        fees: 60,
        address: { line1: '27th Cross, Richmond', line2: 'Circle, Ring Road, London' }
    },
    {
        _id: 'doc15',
        name: 'Dr. Amelia Hill',
        email: 'amelia@gmail.com',
        password: '123456',
        image: doc15,
        speciality: 'Dermatologist',
        degree: 'MBBS',
        experience: '1 Year',
        about: 'Expert in pigmentation issues, cosmetic procedures, and skincare.',
        fees: 30,
        address: { line1: '37th Cross, Richmond', line2: 'Circle, Ring Road, London' }
    },
];
