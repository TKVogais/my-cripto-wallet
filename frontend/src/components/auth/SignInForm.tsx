"use client";
import Input from "@/components/form/input/InputField";
import Label from "@/components/form/Label";
import Button from "@/components/ui/button/Button";
import React, { useState } from "react";
import Alert from "../ui/alert/Alert";
import { useAuth } from "@/context/context.auth";
import { FaEye, FaEyeSlash } from "react-icons/fa";

export default function SignInForm() {

  const { states, libs } = useAuth()
  const { message } = states
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    libs.login(states.user, states.password)
  }


  return (
    <div className="flex flex-col flex-1 lg:w-1/2 w-full">
      <div className="flex flex-col justify-center flex-1 w-full max-w-md mx-auto">
        <div>
          <div className="mb-5 sm:mb-8">
            <div className="flex items-center gap-4 mb-5">
              <h1 className="mb-0 font-semibold text-gray-800 text-title-sm dark:text-white/90 sm:text-title-md">
                Login
              </h1>

              {states.load && (
                <div className="w-8 h-8 border-4 border-gray-300 border-t-gray-800 rounded-full animate-spin"></div>
              )}
            </div>

            <div className="flex flex-col h-10">
              {message === "" ?
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Forneça seus dados para fazer o login!
                </p>
                :
                <Alert
                  variant={libs.statusForVariant(states.status)}
                  title={states.message}
                  message=""
                  showLink={false}
                  linkHref="/"
                  linkText="Learn more"
                />
              }
            </div>
          </div>

          <div>
            <form onSubmit={handleLogin}>
              <div className="space-y-6">
                <div>
                  <Label>Usuário</Label>
                  <Input
                    placeholder="Usuário"
                    type="text"
                    value={states.user}
                    onChange={(e) => libs.updateState("user", e.target.value)}
                  />
                </div>
                <div>
                  <Label>Senha</Label>
                  <div className="relative">
                    <Input
                      type={showPassword ? "text" : "password"}
                      placeholder="Senha"
                      value={states.password}
                      onChange={(e) => libs.updateState("password", e.target.value)}
                    />
                    <span
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute z-30 -translate-y-1/2 cursor-pointer right-4 top-1/2"
                    >
                      {showPassword ? <FaEye /> : <FaEyeSlash />}
                    </span>
                  </div>
                </div>
                <div>
                  <Button
                    className="w-full"
                    size="sm"
                    disabled={states.load}>
                    Login
                  </Button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
