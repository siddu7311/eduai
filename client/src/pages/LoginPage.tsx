import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Mail, Chrome } from "lucide-react";
import LoadingSpinner from "@/components/LoadingSpinner";

interface LoginPageProps {
  onLogin?: () => void;
}

export default function LoginPage({ onLogin }: LoginPageProps) {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [otp, setOtp] = useState("");

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    console.log('Google login triggered');
    // todo: remove mock functionality - integrate with Supabase Google OAuth
    setTimeout(() => {
      setIsLoading(false);
      onLogin?.();
    }, 2000);
  };

  const handleEmailOtp = async () => {
    if (!isOtpSent) {
      setIsLoading(true);
      console.log('Sending OTP to:', email);
      // todo: remove mock functionality - integrate with Supabase Magic Link
      setTimeout(() => {
        setIsLoading(false);
        setIsOtpSent(true);
      }, 1500);
    } else {
      setIsLoading(true);
      console.log('Verifying OTP:', otp);
      // todo: remove mock functionality - verify OTP with Supabase
      setTimeout(() => {
        setIsLoading(false);
        onLogin?.();
      }, 1500);
    }
  };

  const resetOtp = () => {
    setIsOtpSent(false);
    setOtp("");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 to-chart-2/5 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-primary-foreground font-bold text-xl">EA</span>
          </div>
          <CardTitle className="text-2xl">Welcome to EduAI Hub</CardTitle>
          <CardDescription>
            Transform your learning with AI-powered education tools
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Google Login */}
          <Button
            variant="outline"
            className="w-full hover-elevate"
            onClick={handleGoogleLogin}
            disabled={isLoading}
            data-testid="button-google-login"
          >
            {isLoading ? (
              <LoadingSpinner size="sm" />
            ) : (
              <>
                <Chrome className="w-4 h-4 mr-2" />
                Continue with Google
              </>
            )}
          </Button>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <Separator className="w-full" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-card px-2 text-muted-foreground">Or</span>
            </div>
          </div>

          {/* Email OTP */}
          <div className="space-y-4">
            {!isOtpSent ? (
              <>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    data-testid="input-email"
                  />
                </div>
                <Button
                  className="w-full hover-elevate"
                  onClick={handleEmailOtp}
                  disabled={!email || isLoading}
                  data-testid="button-send-otp"
                >
                  {isLoading ? (
                    <LoadingSpinner size="sm" />
                  ) : (
                    <>
                      <Mail className="w-4 h-4 mr-2" />
                      Send Magic Link
                    </>
                  )}
                </Button>
              </>
            ) : (
              <>
                <div className="text-center">
                  <p className="text-sm text-muted-foreground">
                    We sent a magic link to <strong>{email}</strong>
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Check your email and enter the verification code
                  </p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="otp">Verification Code</Label>
                  <Input
                    id="otp"
                    type="text"
                    placeholder="Enter 6-digit code"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    maxLength={6}
                    data-testid="input-otp"
                  />
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    className="flex-1 hover-elevate"
                    onClick={resetOtp}
                    disabled={isLoading}
                    data-testid="button-back"
                  >
                    Back
                  </Button>
                  <Button
                    className="flex-1 hover-elevate"
                    onClick={handleEmailOtp}
                    disabled={otp.length !== 6 || isLoading}
                    data-testid="button-verify-otp"
                  >
                    {isLoading ? <LoadingSpinner size="sm" /> : "Verify"}
                  </Button>
                </div>
              </>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}