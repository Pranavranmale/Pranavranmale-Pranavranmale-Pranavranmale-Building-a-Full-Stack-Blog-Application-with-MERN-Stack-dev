import { memo } from 'react';
import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from '@/components/ui/input';
import * as z from 'zod';
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { Card } from '@/components/ui/card';
import { RouteSignIN } from '@/helper/RouteName';
import { Link, useNavigate } from 'react-router-dom';
import { getEnv } from '@/helper/getEnv';
import { showTost } from '@/helper/showTost';
import GoogleLogin from '@/components/GoogleLogin';

const SignUp = () => {

  const navigate =useNavigate()


 const formSchema = z.object({
    name:z.string().min(3,'Name must be at list 8 character long'),
    email: z.string().email(),
    password:z.string().min(8,'Password must be at list 4 character long'),
    confirmPassword: z.string()
  }).refine(data => data.password === data.confirmPassword, {
    message: "Password and confirm password should be same.",
    path: ["confirmPassword"],
  });

    const form = useForm({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name:'',
            email: '',
            password: '',
            confirmPassword:'',
        },
    })
  
  async function onSubmit(values) {
      try{
          const response=await fetch(`${getEnv('VITE_API_BASE_URL')}/auth/register`,{
            method:'post',
            headers:{'Content-type':'application/json'},
            body: JSON.stringify(values)
          })
          const data=await response.json()
          if(!response.ok){
              return showTost('error',data.message)
          }
            navigate(RouteSignIN)
            showTost('success',data.message)
          
      }catch(error){
          showTost('error',error.message)
      }
    }


  return (
      <div className='justify-center flex items-center h-screen w-screen'>
        <Card className="w-[400px] p-5">
          <h1 className='text-2xl font-bold text-center mb-5'>Create Your Account</h1>
          <div className='mb-10'>
            <GoogleLogin/>
            <div className='border my-5 flex justify-center items-center'>
              <span className='absolute bg-white text-sm'>Or</span>
            </div>
          </div>


           <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <div className='mb-3'>
            <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Name</FormLabel>
                <FormControl>
                  <Input placeholder="Enter your Name" {...field} />
                </FormControl>
                
                <FormMessage />
              </FormItem>
            )}
          />
          </div>
          <div className='mb-3'>
            <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input placeholder="Enter your Email" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          </div>
          <div className='mb-3'>
            <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Password</FormLabel>
                <FormControl>
                  <Input type="password" placeholder="Enter your Password" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          </div>
          
          <div className='mb-3'>
            <FormField
            control={form.control}
            name="confirmPassword"
            render={({ field }) => (
              <FormItem>
                <FormLabel>confirmPassword</FormLabel>
                <FormControl>
                  <Input type="password" placeholder="Enter Password again" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          </div>
          <div className='mt-5'>
            <Button className="w-full" type="submit">Sign Up</Button>
             <div className='mt-5 text-sm flex justify-center items-center gap-2'>
            <p>Allready have account?</p>
            <Link className='text-blue-500 hover:underline' to={RouteSignIN}>SignIn</Link>
          </div>
          </div>
         
        </form>
            </Form>
        </Card>
      </div>
  );
};

export default memo(SignUp);