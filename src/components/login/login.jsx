import { Button, Input, Spinner, toast } from "@heroui/react";
import { Eye, EyeOff, CircleUserRound } from "lucide-react";
import { useState } from "react";
import { createUserWithEmailAndPassword , signInWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "../../lib/firebase";
import { doc, setDoc } from "firebase/firestore";

export default function Login() {
  const [Isvisible, setIsvisible] = useState(false);
  const [Isseen, setIsseen] = useState(false);
  const [isLoading, setIsLoading] = useState({ login: false, register: false });

  const [avatar, setAvatar] = useState({file: null,url: "", });

  function handleImageChange(e) {
    const file = e.target.files[0];
    if (!file) return;

    setIsLoading(true);

    const reader = new FileReader();
    reader.onloadend = () => {
      const img = new Image();
      img.src = reader.result;
      img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = 200;
        canvas.height = 200;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, 200, 200);
        const compressedBase64 = canvas.toDataURL("image/jpeg", 0.7);

        setAvatar({
          file: file,
          url: compressedBase64,
        });

        setIsLoading(false);
      };
    };
    reader.readAsDataURL(file);
  }

  async function handleLogin(e) {
    e.preventDefault();

    setIsLoading((prev) => ({ ...prev, login: true }));

    const formData = new FormData(e.currentTarget);

    const { email, password } = Object.fromEntries(formData);

    try {
      await signInWithEmailAndPassword(auth, email, password);
      toast.success("Login successful!");
    } catch (error) {
      toast.warning(error.message);
    } finally {
      setIsLoading((prev) => ({ ...prev, login: false }));
    }
  }

  async function handleRegister(e) {
    e.preventDefault();
    setIsLoading((prev) => ({ ...prev, register: true }));

    const formData = new FormData(e.currentTarget);
    const { email, password, username } = Object.fromEntries(formData);

    try {
      const response = await createUserWithEmailAndPassword(
        auth,
        email,
        password,
      );

      await setDoc(doc(db, "users", response.user.uid), {
        username,
        email,
        avatar: avatar.url,
        id: response.user.uid,
        blocked: [],
      });

      await setDoc(doc(db, "userChats", response.user.uid), {
        chats: [],
      });

      toast.success("Account created successfully!");
    } catch (error) {
      toast.warning(error.message);
    } finally {
      setIsLoading((prev) => ({ ...prev, register: false }));
    }
  }

  return (
    <div className="min-h-[90vh] min-w-[80vw] flex">
      {/* Login Form */}
      <div className="w-1/2 flex flex-col items-center justify-center border-r border-[rgba(255,255,255,0.125)]">
        <div className="w-full max-w-sm">
          <h1 className="text-white text-3xl font-bold text-center mb-8">
            Welcome Back
          </h1>
          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            <Input
              name="email"
              type="email"
              label="Email"
              placeholder="Enter your email"
              className="bg-[rgba(17,25,40,0.5)] text-white focus:ring-0 focus:outline-none focus:border-none"
            />
            <div className="relative">
              <Input
                name="password"
                label="Password"
                type={Isvisible ? "text" : "password"}
                placeholder="Enter your password"
                className="bg-[rgba(17,25,40,0.5)] text-white w-full focus:ring-0 focus:outline-none focus:border-none"
              />
              <button
                className="absolute cursor-pointer right-3 top-1/2 -translate-y-1/2"
                type="button"
                onClick={() => setIsvisible((prev) => !prev)}
              >
                {Isvisible ? (
                  <EyeOff className="w-5 h-5" />
                ) : (
                  <Eye className="w-5 h-5" />
                )}
              </button>
            </div>
            <Button
              type="submit"
              className="w-full bg-blue-500 text-white font-semibold mt-2"
              isDisabled={isLoading?.login}
            >
              {isLoading.login ? (
                <Spinner color="current" size="sm" />
              ) : (
                "Sign in"
              )}
            </Button>
          </form>
        </div>
      </div>

      {/* Register Form */}
      <div className="w-1/2 flex flex-col items-center justify-center">
        <div className="w-full max-w-sm">
          <h2 className="text-white text-3xl font-bold text-center mb-8">
            Create Account
          </h2>
          <form onSubmit={handleRegister} className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full overflow-hidden bg-[rgba(17,25,40,0.5)] border border-white/10 flex items-center justify-center shrink-0">
                {isLoading.register ? (
                  <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                ) : avatar.url ? (
                  <img
                    src={avatar.url}
                    alt="avatar"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <CircleUserRound className="w-6 h-6 text-gray-400" />
                )}
              </div>
              <Input
                name="userimage"
                type="file"
                label="User Image"
                onChange={handleImageChange}
                className="bg-[rgba(17,25,40,0.5)] text-white cursor-pointer w-full"
                accept="image/*"
              />
            </div>
            <Input
              name="username"
              type="text"
              label="Username"
              placeholder="Enter your username"
              className="bg-[rgba(17,25,40,0.5)] text-white focus:ring-0 focus:outline-none focus:border-none"
            />
            <Input
              name="email"
              type="email"
              label="Email"
              placeholder="Enter your email"
              className="bg-[rgba(17,25,40,0.5)] text-white focus:ring-0 focus:outline-none focus:border-none"
            />
            <div className="relative">
              <Input
                name="password"
                label="Password"
                type={Isseen ? "text" : "password"}
                placeholder="Enter your password"
                className="bg-[rgba(17,25,40,0.5)] text-white w-full focus:ring-0 focus:outline-none focus:border-none"
              />
              <button
                className="absolute cursor-pointer right-3 top-1/2 -translate-y-1/2"
                type="button"
                onClick={() => setIsseen((prev) => !prev)}
              >
                {Isseen ? (
                  <EyeOff className="w-5 h-5" />
                ) : (
                  <Eye className="w-5 h-5" />
                )}
              </button>
            </div>
            <Button
              type="submit"
              isDisabled={isLoading?.register}
              className="w-full bg-blue-500 text-white font-semibold mt-2"
            >
              {isLoading.register ? (
                <Spinner color="current" size="sm" />
              ) : (
                "Sign Up"
              )}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
