import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "@/state/auth-context";
import { Heart, Activity } from "lucide-react";

export default function Index() {
  const navigate = useNavigate();
  const { login, register, isAuthenticated } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [loginData, setLoginData] = useState({ username: "", password: "" });
  const [registerData, setRegisterData] = useState({
    username: "",
    email: "",
    password: "",
    password2: "",
    first_name: "",
    last_name: "",
    role: "paciente",
    cpf: "",
  });

  if (isAuthenticated) {
    navigate("/app");
    return null;
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await login(loginData.username, loginData.password);
      navigate("/app");
    } catch (error) {
      // Error is handled by toast in login function
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await register(registerData);
      setRegisterData({
        username: "",
        email: "",
        password: "",
        password2: "",
        first_name: "",
        last_name: "",
        role: "paciente",
        cpf: "",
      });
    } catch (error) {
      // Error is handled by toast in register function
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/10 via-background to-accent/5 flex items-center justify-center p-4">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative w-full max-w-md">
        <div className="flex items-center justify-center mb-8">
          <div className="flex items-center gap-2">
            <div className="p-3 rounded-lg bg-primary text-primary-foreground">
              <Heart className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Saúde Digital 360</h1>
              <p className="text-sm text-muted-foreground">
                Plataforma de Saúde Integrada
              </p>
            </div>
          </div>
        </div>

        <Tabs defaultValue="login" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="login">Login</TabsTrigger>
            <TabsTrigger value="register">Cadastro</TabsTrigger>
          </TabsList>

          <TabsContent value="login">
            <Card>
              <CardHeader>
                <CardTitle>Entrar</CardTitle>
                <CardDescription>
                  Acesse sua conta para continuar
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleLogin} className="space-y-4">
                  <div>
                    <label className="text-sm font-medium">Usuário</label>
                    <Input
                      type="text"
                      placeholder="seu_usuario"
                      value={loginData.username}
                      onChange={(e) =>
                        setLoginData({ ...loginData, username: e.target.value })
                      }
                      disabled={isLoading}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Senha</label>
                    <Input
                      type="password"
                      placeholder="••••••••"
                      value={loginData.password}
                      onChange={(e) =>
                        setLoginData({ ...loginData, password: e.target.value })
                      }
                      disabled={isLoading}
                    />
                  </div>
                  <Button type="submit" className="w-full" disabled={isLoading}>
                    {isLoading ? "Entrando..." : "Entrar"}
                  </Button>
                  <div className="pt-4 border-t">
                    <p className="text-xs text-muted-foreground text-center mb-3">
                      Usuários de teste:
                    </p>
                    <div className="space-y-2 text-xs">
                      <div className="p-2 bg-muted rounded">
                        <p>
                          <strong>Paciente:</strong> paciente / 12345678
                        </p>
                      </div>
                      <div className="p-2 bg-muted rounded">
                        <p>
                          <strong>Médico:</strong> medico / 12345678
                        </p>
                      </div>
                      <div className="p-2 bg-muted rounded">
                        <p>
                          <strong>Atendente:</strong> atendente / 12345678
                        </p>
                      </div>
                    </div>
                  </div>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="register">
            <Card>
              <CardHeader>
                <CardTitle>Cadastro</CardTitle>
                <CardDescription>Crie uma nova conta</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleRegister} className="space-y-4">
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-sm font-medium">Nome</label>
                      <Input
                        placeholder="João"
                        value={registerData.first_name}
                        onChange={(e) =>
                          setRegisterData({
                            ...registerData,
                            first_name: e.target.value,
                          })
                        }
                        disabled={isLoading}
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium">Sobrenome</label>
                      <Input
                        placeholder="Silva"
                        value={registerData.last_name}
                        onChange={(e) =>
                          setRegisterData({
                            ...registerData,
                            last_name: e.target.value,
                          })
                        }
                        disabled={isLoading}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium">Usuário</label>
                    <Input
                      placeholder="seu_usuario"
                      value={registerData.username}
                      onChange={(e) =>
                        setRegisterData({
                          ...registerData,
                          username: e.target.value,
                        })
                      }
                      disabled={isLoading}
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium">Email</label>
                    <Input
                      type="email"
                      placeholder="seu@email.com"
                      value={registerData.email}
                      onChange={(e) =>
                        setRegisterData({
                          ...registerData,
                          email: e.target.value,
                        })
                      }
                      disabled={isLoading}
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium">
                      CPF (apenas números)
                    </label>
                    <Input
                      placeholder="12345678901"
                      value={registerData.cpf}
                      onChange={(e) =>
                        setRegisterData({
                          ...registerData,
                          cpf: e.target.value,
                        })
                      }
                      disabled={isLoading}
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium">
                      Tipo de Usuário
                    </label>
                    <select
                      value={registerData.role}
                      onChange={(e) =>
                        setRegisterData({
                          ...registerData,
                          role: e.target.value,
                        })
                      }
                      disabled={isLoading}
                      className="w-full px-3 py-2 rounded-md border border-input bg-background"
                    >
                      <option value="paciente">Paciente</option>
                      <option value="medico">Médico</option>
                      <option value="atendente">Atendente</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-sm font-medium">Senha</label>
                      <Input
                        type="password"
                        placeholder="••••••••"
                        value={registerData.password}
                        onChange={(e) =>
                          setRegisterData({
                            ...registerData,
                            password: e.target.value,
                          })
                        }
                        disabled={isLoading}
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium">Confirmar</label>
                      <Input
                        type="password"
                        placeholder="••••••••"
                        value={registerData.password2}
                        onChange={(e) =>
                          setRegisterData({
                            ...registerData,
                            password2: e.target.value,
                          })
                        }
                        disabled={isLoading}
                      />
                    </div>
                  </div>

                  <Button type="submit" className="w-full" disabled={isLoading}>
                    {isLoading ? "Cadastrando..." : "Cadastrar"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <div className="mt-8 grid grid-cols-3 gap-4">
          <Card className="text-center">
            <CardContent className="pt-6">
              <Activity className="h-6 w-6 mx-auto mb-2 text-primary" />
              <p className="text-sm font-medium">Consultas</p>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="pt-6">
              <Heart className="h-6 w-6 mx-auto mb-2 text-primary" />
              <p className="text-sm font-medium">Registros</p>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="pt-6">
              <Activity className="h-6 w-6 mx-auto mb-2 text-primary" />
              <p className="text-sm font-medium">Atendimento</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
