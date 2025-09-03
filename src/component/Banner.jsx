import backImg from '../assets/image/bg01.jpg';

const Banner = () => {
    return (
        <div
            style={{
                backgroundImage: `url(${backImg})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                height: '100vh',
            }}
        >
            <div className="flex flex-col items-center justify-center h-full bg-black/40 text-center px-6">
                <h1 className="text-white text-4xl font-bold mb-4">
                    Avoid Hassels & Delays
                </h1>
                <p className="text-gray-100 max-w-2xl">
                    Doctor’s Appointment Management System is an online platform that allows patients to easily find doctors and book appointments. 
                    Doctors can manage their schedules while patients can get services from home. It makes communication between doctors and patients 
                    simple, fast, and efficient.
                </p>
            </div>
        </div>
    );
};

export default Banner;
