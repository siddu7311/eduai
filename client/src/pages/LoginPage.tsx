import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { Mail, Chrome } from "lucide-react";
import LoadingSpinner from "@/components/LoadingSpinner";
import { useAuth } from "@/contexts/AuthContext";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isOtpSent, setIsOtpSent] = useState(false);
  const { signInWithGoogle, signInWithOtp } = useAuth();
  const { toast } = useToast();

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    const { error } = await signInWithGoogle();
    if (error) {
      toast({
        title: "Authentication Error",
        description: error.message,
        variant: "destructive",
      });
    }
    setIsLoading(false);
  };

  const handleEmailOtp = async () => {
    if (!isOtpSent) {
      setIsLoading(true);
      const { error } = await signInWithOtp(email);
      if (error) {
        toast({
          title: "Error",
          description: error.message,
          variant: "destructive",
        });
      } else {
        setIsOtpSent(true);
        toast({
          title: "Magic Link Sent",
          description: `Check your email at ${email} for the magic link.`,
        });
      }
      setIsLoading(false);
    }
  };

  const resetOtp = () => {
    setIsOtpSent(false);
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
                    Check your email and click the link to sign in
                  </p>
                </div>
                <Button
                  variant="outline"
                  className="w-full hover-elevate"
                  onClick={resetOtp}
                  disabled={isLoading}
                  data-testid="button-back"
                >
                  Back
                </Button>
              </>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}