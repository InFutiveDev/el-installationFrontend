import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Loader2, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { SERVICES } from '@/data/services';
import { ContactFormData } from '@/types';

const formSchema = z.object({
  name: z.string().min(2, { message: 'Vänligen fyll i ditt namn (minst 2 tecken)' }),
  email: z.string().email({ message: 'Vänligen fyll i en giltig e-postadress' }),
  phone: z.string().min(8, { message: 'Vänligen fyll i ett giltigt telefonnummer' }),
  address: z.string().min(5, { message: 'Vänligen fyll i din adress' }),
  serviceType: z.string().min(1, { message: 'Vänligen välj en tjänst' }),
  message: z.string().min(10, { message: 'Vänligen beskriv ditt ärende (minst 10 tecken)' }),
});

export const ContactForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      serviceType: '',
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    console.log('Form data:', data);
    setIsSubmitting(false);
    setIsSuccess(true);
    reset();
    
    // Reset success message after 5 seconds
    setTimeout(() => setIsSuccess(false), 5000);
  };

  if (isSuccess) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-xl p-8 text-center">
        <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4" />
        <h3 className="text-xl font-bold text-green-800 mb-2">Tack för ditt meddelande!</h3>
        <p className="text-green-700">
          Vi har tagit emot din förfrågan och återkommer till dig så snart som möjligt, vanligtvis inom några timmar.
        </p>
        <Button 
          variant="outline" 
          className="mt-6 border-green-500 text-green-700 hover:bg-green-100" 
          onClick={() => setIsSuccess(false)}
        >
          Skicka ett till meddelande
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-1">
          <Input
            placeholder="Namn"
            {...register('name')}
            className={errors.name ? 'border-destructive' : ''}
          />
          {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
        </div>
        <div className="space-y-1">
          <Input
            placeholder="Telefonnummer"
            type="tel"
            {...register('phone')}
            className={errors.phone ? 'border-destructive' : ''}
          />
          {errors.phone && <p className="text-xs text-destructive">{errors.phone.message}</p>}
        </div>
      </div>

      <div className="space-y-1">
        <Input
          placeholder="E-postadress"
          type="email"
          {...register('email')}
          className={errors.email ? 'border-destructive' : ''}
        />
        {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
      </div>

      <div className="space-y-1">
        <Input
          placeholder="Gatuadress & Ort"
          {...register('address')}
          className={errors.address ? 'border-destructive' : ''}
        />
        {errors.address && <p className="text-xs text-destructive">{errors.address.message}</p>}
      </div>

      <div className="space-y-1">
        <Select onValueChange={(value) => setValue('serviceType', value)}>
          <SelectTrigger className={errors.serviceType ? 'border-destructive' : ''}>
            <SelectValue placeholder="Välj tjänst" />
          </SelectTrigger>
          <SelectContent>
            {SERVICES.map((service) => (
              <SelectItem key={service.id} value={service.title}>
                {service.title}
              </SelectItem>
            ))}
            <SelectItem value="Övrigt">Övrigt / Vet ej</SelectItem>
          </SelectContent>
        </Select>
        {errors.serviceType && <p className="text-xs text-destructive">{errors.serviceType.message}</p>}
      </div>

      <div className="space-y-1">
        <Textarea
          placeholder="Berätta kort om vad du behöver hjälp med..."
          rows={4}
          {...register('message')}
          className={errors.message ? 'border-destructive' : ''}
        />
        {errors.message && <p className="text-xs text-destructive">{errors.message.message}</p>}
      </div>

      <div className="pt-2">
        <Button 
          type="submit" 
          className="w-full btn-yellow h-12 text-lg"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              Skickar...
            </>
          ) : (
            'Skicka förfrågan'
          )}
        </Button>
      </div>

      <p className="text-[10px] text-muted-foreground text-center mt-4">
        Genom att skicka formuläret godkänner du att vi hanterar dina personuppgifter i enlighet med GDPR för att kunna hantera din förfrågan.
      </p>
    </form>
  );
};