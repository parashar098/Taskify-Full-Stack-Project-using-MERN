import { motion } from "framer-motion";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import { Button, Loading, Textbox, ThemeToggle } from "../components";
import { useLoginMutation } from "../redux/slices/api/authApiSlice";
import { setCredentials } from "../redux/slices/authSlice";

const Login = () => {
  const logoUrl =
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRVO-O5epUSvXueGJb8lo2d2rJ5FsznjP2vQ&s";

  const { user } = useSelector((state) => state.auth);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [login, { isLoading }] = useLoginMutation();

  const handleLogin = async (data) => {
    try {
      const res = await login(data).unwrap();

      dispatch(setCredentials(res));
      navigate("/dashboard");
    } catch (err) {
      toast.error(err?.data?.message || err.error);
    }
  };

  useEffect(() => {
    user && navigate("/dashboard");
  }, [user, navigate]);

  return (
    <div className='min-h-screen bg-gradient-to-br from-[#0b1021] via-[#0f172a] to-[#0b1021] flex items-center justify-center px-4 relative overflow-hidden'>
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className='absolute inset-0 pointer-events-none'
      >
        <div className='absolute -left-10 top-10 w-72 h-72 bg-blue-500/20 blur-3xl rounded-full' />
        <div className='absolute right-0 bottom-0 w-80 h-80 bg-cyan-400/10 blur-3xl rounded-full' />
      </motion.div>

      <div className='w-full max-w-5xl grid lg:grid-cols-2 gap-10 relative z-10'>
        <div className='text-white space-y-6'>
          <Link to='/' className='flex items-center gap-3 group w-fit'>
            <div className='w-14 h-14 rounded-xl overflow-hidden border border-white/20 shadow-lg'>
              <img
                src={logoUrl}
                alt='Taskify logo'
                className='w-full h-full object-cover'
                loading='lazy'
              />
            </div>
            <div className='flex flex-col'>
              <span className='text-4xl font-black leading-tight'>Taskify</span>
              <span className='text-2xl font-medium text-blue-300'>Premium Task Manager</span>
            </div>
          </Link>

          <Link
            to='/'
            className='flex items-center gap-2 text-sm text-blue-200 hover:text-white transition-colors w-fit'
          >
            <ArrowLeft size={16} />
            Back to Home
          </Link>

          <p className='flex items-center gap-2 text-sm text-blue-200'>
            <span className='px-2 py-1 rounded-full bg-white/10 border border-white/10'>
              Premium SaaS
            </span>
            SSO-ready, team aware, live insights
          </p>
          <h1 className='text-4xl md:text-5xl font-black leading-tight'>
            Welcome back to the fastest way to keep your team shipping.
          </h1>
          <p className='text-gray-300 max-w-xl'>
            Modern workflows, realtime notifications, and role-aware access for
            every teammate. Flip the switch and keep moving.
          </p>
          <div className='flex gap-3 items-center'>
            <ThemeToggle />
            <div className='text-sm text-gray-300'>
              Dark mode is remembered across sessions.
            </div>
          </div>
        </div>

        <motion.form
          onSubmit={handleSubmit(handleLogin)}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className='bg-white/10 backdrop-blur-2xl border border-white/15 shadow-2xl rounded-3xl px-10 py-12 flex flex-col gap-6'
        >
          <div className='flex justify-between items-start'>
            <div>
              <p className='text-3xl font-bold text-white'>Log in</p>
              <p className='text-gray-300 text-sm'>
                Secure access to your workspace.
              </p>
            </div>
            <span className='text-xs text-blue-100 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-300/30'>
              SOC2-ready
            </span>
          </div>

          <div className='flex flex-col gap-4'>
            <Textbox
              placeholder='you@example.com'
              type='email'
              name='email'
              label='Email Address'
              className='w-full rounded-2xl bg-white/10 text-white border-white/20 placeholder:text-gray-300'
              labelClass='text-gray-100'
              register={register("email", {
                required: "Email Address is required!",
              })}
              error={errors.email ? errors.email.message : ""}
            />
            <Textbox
              placeholder='password'
              type='password'
              name='password'
              label='Password'
              className='w-full rounded-2xl bg-white/10 text-white border-white/20 placeholder:text-gray-300'
              labelClass='text-gray-100'
              register={register("password", {
                required: "Password is required!",
              })}
              error={errors.password ? errors.password?.message : ""}
            />
            <span className='text-sm text-gray-300 hover:underline cursor-pointer text-right'>
              Forget Password?
            </span>
          </div>

          {isLoading ? (
            <Loading />
          ) : (
            <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}>
              <Button
                type='submit'
                label='Log in'
                className='w-full h-12 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-2xl shadow-lg shadow-blue-500/30'
              />
            </motion.div>
          )}

          <p className='text-sm text-gray-200 text-center'>
            Don&apos;t have an account?{" "}
            <Link
              to='/sign-up'
              className='text-blue-200 font-semibold hover:underline'
            >
              Create one
            </Link>
          </p>
        </motion.form>
      </div>
    </div>
  );
};

export default Login;
