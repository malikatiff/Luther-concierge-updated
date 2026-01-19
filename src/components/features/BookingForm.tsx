import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Calendar, Clock, MapPin, Users, Car, CheckCircle2 } from 'lucide-react';
import { BookingData } from '@/types';
import { SERVICES, VEHICLES } from '@/constants/services';

interface BookingFormProps {
  initialData?: Partial<BookingData>;
}

export default function BookingForm({ initialData }: BookingFormProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<Partial<BookingData>>({
    serviceType: '',
    pickupLocation: '',
    dropoffLocation: '',
    date: '',
    time: '',
    passengers: 1,
    vehiclePreference: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (initialData) {
      setFormData(prev => ({ ...prev, ...initialData }));
    }
  }, [initialData]);

  const handleChange = (field: keyof BookingData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Save to localStorage
    localStorage.setItem('booking', JSON.stringify(formData));
    
    setIsSubmitted(true);
    console.log('Booking submitted:', formData);
  };

  if (isSubmitted) {
    return (
      <Card className="bg-luxury-gray-dark/50 backdrop-blur-sm border-luxury-gold/20 p-12 text-center">
        <div className="max-w-md mx-auto">
          <div className="w-20 h-20 rounded-full bg-luxury-gold/20 flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10 text-luxury-gold" />
          </div>
          <h3 className="font-display text-3xl text-luxury-gold mb-4">Booking Confirmed</h3>
          <p className="text-white/70 mb-6 leading-relaxed">
            Thank you for choosing Elite. Your reservation has been received and our team will contact you shortly to confirm your custom quote and finalize the details.
          </p>
          <div className="bg-luxury-black/50 rounded-lg p-6 text-left space-y-3 mb-8">
            <div className="flex justify-between text-sm">
              <span className="text-white/60">Service:</span>
              <span className="text-white font-medium">{formData.serviceType}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-white/60">Date & Time:</span>
              <span className="text-white font-medium">{formData.date} at {formData.time}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-white/60">Vehicle:</span>
              <span className="text-white font-medium">{formData.vehiclePreference}</span>
            </div>
          </div>
          <Button
            onClick={() => {
              setIsSubmitted(false);
              setCurrentStep(1);
              setFormData({
                serviceType: '',
                pickupLocation: '',
                dropoffLocation: '',
                date: '',
                time: '',
                passengers: 1,
                vehiclePreference: '',
                firstName: '',
                lastName: '',
                email: '',
                phone: '',
              });
            }}
            className="bg-luxury-gold hover:bg-luxury-gold-light text-luxury-black font-semibold"
          >
            Make Another Booking
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <Card className="bg-luxury-gray-dark/50 backdrop-blur-sm border-luxury-gold/20 p-8">
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          {[1, 2, 3].map((step) => (
            <div key={step} className="flex items-center flex-1">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                  currentStep >= step
                    ? 'bg-luxury-gold text-luxury-black'
                    : 'bg-luxury-gray-medium text-white/40'
                }`}
              >
                {step}
              </div>
              {step < 3 && (
                <div
                  className={`flex-1 h-1 mx-2 ${
                    currentStep > step ? 'bg-luxury-gold' : 'bg-luxury-gray-medium'
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        <h3 className="font-display text-2xl text-luxury-gold">
          {currentStep === 1 && 'Service & Journey Details'}
          {currentStep === 2 && 'Vehicle Selection'}
          {currentStep === 3 && 'Personal Information'}
        </h3>
      </div>

      <form onSubmit={handleSubmit}>
        {/* Step 1: Service Details */}
        {currentStep === 1 && (
          <div className="space-y-6">
            <div>
              <Label className="text-white/90 mb-2 flex items-center">
                <Car className="w-4 h-4 mr-2 text-luxury-gold" />
                Service Type
              </Label>
              <select
                value={formData.serviceType}
                onChange={(e) => handleChange('serviceType', e.target.value)}
                className="w-full px-4 py-3 bg-luxury-black/50 border border-luxury-gold/20 rounded-lg text-white focus:border-luxury-gold/50 focus:outline-none"
                required
              >
                <option value="">Select a service</option>
                {SERVICES.map((service) => (
                  <option key={service.id} value={service.name}>
                    {service.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <Label className="text-white/90 mb-2 flex items-center">
                <MapPin className="w-4 h-4 mr-2 text-luxury-gold" />
                Pickup Location
              </Label>
              <Input
                type="text"
                value={formData.pickupLocation}
                onChange={(e) => handleChange('pickupLocation', e.target.value)}
                className="bg-luxury-black/50 border-luxury-gold/20 text-white"
                placeholder="Enter pickup address"
                required
              />
            </div>

            <div>
              <Label className="text-white/90 mb-2 flex items-center">
                <MapPin className="w-4 h-4 mr-2 text-luxury-gold" />
                Drop-off Location
              </Label>
              <Input
                type="text"
                value={formData.dropoffLocation}
                onChange={(e) => handleChange('dropoffLocation', e.target.value)}
                className="bg-luxury-black/50 border-luxury-gold/20 text-white"
                placeholder="Enter destination"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-white/90 mb-2 flex items-center">
                  <Calendar className="w-4 h-4 mr-2 text-luxury-gold" />
                  Date
                </Label>
                <Input
                  type="date"
                  value={formData.date}
                  onChange={(e) => handleChange('date', e.target.value)}
                  className="bg-luxury-black/50 border-luxury-gold/20 text-white"
                  required
                />
              </div>

              <div>
                <Label className="text-white/90 mb-2 flex items-center">
                  <Clock className="w-4 h-4 mr-2 text-luxury-gold" />
                  Time
                </Label>
                <Input
                  type="time"
                  value={formData.time}
                  onChange={(e) => handleChange('time', e.target.value)}
                  className="bg-luxury-black/50 border-luxury-gold/20 text-white"
                  required
                />
              </div>
            </div>

            <div>
              <Label className="text-white/90 mb-2 flex items-center">
                <Users className="w-4 h-4 mr-2 text-luxury-gold" />
                Number of Passengers
              </Label>
              <Input
                type="number"
                min="1"
                max="20"
                value={formData.passengers}
                onChange={(e) => handleChange('passengers', parseInt(e.target.value))}
                className="bg-luxury-black/50 border-luxury-gold/20 text-white"
                required
              />
            </div>
          </div>
        )}

        {/* Step 2: Vehicle Selection */}
        {currentStep === 2 && (
          <div className="space-y-4">
            {VEHICLES.map((vehicle) => (
              <Card
                key={vehicle.id}
                onClick={() => handleChange('vehiclePreference', vehicle.name)}
                className={`cursor-pointer transition-all duration-300 p-4 ${
                  formData.vehiclePreference === vehicle.name
                    ? 'bg-luxury-gold/20 border-luxury-gold'
                    : 'bg-luxury-black/30 border-luxury-gold/20 hover:border-luxury-gold/50'
                }`}
              >
                <div className="flex items-center space-x-4">
                  <img
                    src={vehicle.image}
                    alt={vehicle.name}
                    className="w-24 h-16 object-cover rounded"
                  />
                  <div className="flex-1">
                    <h4 className="text-white font-semibold">{vehicle.name}</h4>
                    <p className="text-white/60 text-sm">{vehicle.category}</p>
                    <p className="text-white/60 text-sm">Up to {vehicle.capacity} passengers</p>
                  </div>
                  {formData.vehiclePreference === vehicle.name && (
                    <CheckCircle2 className="w-6 h-6 text-luxury-gold" />
                  )}
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* Step 3: Personal Information */}
        {currentStep === 3 && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-white/90 mb-2">First Name</Label>
                <Input
                  type="text"
                  value={formData.firstName}
                  onChange={(e) => handleChange('firstName', e.target.value)}
                  className="bg-luxury-black/50 border-luxury-gold/20 text-white"
                  required
                />
              </div>
              <div>
                <Label className="text-white/90 mb-2">Last Name</Label>
                <Input
                  type="text"
                  value={formData.lastName}
                  onChange={(e) => handleChange('lastName', e.target.value)}
                  className="bg-luxury-black/50 border-luxury-gold/20 text-white"
                  required
                />
              </div>
            </div>

            <div>
              <Label className="text-white/90 mb-2">Email</Label>
              <Input
                type="email"
                value={formData.email}
                onChange={(e) => handleChange('email', e.target.value)}
                className="bg-luxury-black/50 border-luxury-gold/20 text-white"
                required
              />
            </div>

            <div>
              <Label className="text-white/90 mb-2">Phone</Label>
              <Input
                type="tel"
                value={formData.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
                className="bg-luxury-black/50 border-luxury-gold/20 text-white"
                required
              />
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-8 pt-6 border-t border-luxury-gold/20">
          {currentStep > 1 && (
            <Button
              type="button"
              onClick={handlePrevious}
              variant="outline"
              className="border-luxury-gold/50 text-luxury-gold hover:bg-luxury-gold/10"
            >
              Previous
            </Button>
          )}
          
          {currentStep < 3 ? (
            <Button
              type="button"
              onClick={handleNext}
              className="bg-luxury-gold hover:bg-luxury-gold-light text-luxury-black font-semibold ml-auto"
            >
              Continue
            </Button>
          ) : (
            <Button
              type="submit"
              className="bg-luxury-gold hover:bg-luxury-gold-light text-luxury-black font-semibold ml-auto"
            >
              Confirm Booking
            </Button>
          )}
        </div>
      </form>
    </Card>
  );
}
