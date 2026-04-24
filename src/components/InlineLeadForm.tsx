import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { User, Phone, MapPin, UserCheck, Mail, MessageSquare, CheckCircle, Loader2, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import logo from "@/assets/logo.jpg";
import { trackFormSubmitSuccess } from "@/lib/tracking";

const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycby6ihmeIGUSXt9CGod-Gm1Hh3lFsj2OJd2U5BE3qXkN-G8F3-Tc2fd5IWSEucd8-HZb/exec";
export const ENQUIRY_STORAGE_KEY = "sumangali_enquiry_submitted";

interface FormErrors {
  name?: string;
  number?: string;
  location?: string;
}

interface InlineLeadFormProps {
  onSuccess?: () => void;
  variant?: "page" | "section";
  redirectAfterSubmit?: boolean;
}

const InlineLeadForm = ({ onSuccess, variant = "section", redirectAfterSubmit = false }: InlineLeadFormProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    name: "",
    number: "",
    reference: "Plotza",
    location: "",
    email: "",
    message: "",
  });

  const handleNumberInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/[^0-9]/g, "");
    setFormData((prev) => ({ ...prev, number: val }));
    if (val.length === 10) {
      setErrors((prev) => ({ ...prev, number: undefined }));
    }
  };

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.number.trim()) {
      newErrors.number = "Phone number is required";
    } else if (formData.number.length !== 10) {
      newErrors.number = "Phone number must be exactly 10 digits";
    }
    if (!formData.location.trim()) newErrors.location = "Location is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      const payload = {
        name: formData.name.trim(),
        number: formData.number.trim(),
        reference: formData.reference.trim(),
        location: formData.location.trim(),
        email: formData.email.trim(),
        message: formData.message.trim(),
      };

      await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload),
        mode: "no-cors",
      });

      trackFormSubmitSuccess("inline_lead_form", {
        name: payload.name,
        phone: payload.number,
        location: payload.location,
      });

      localStorage.setItem(ENQUIRY_STORAGE_KEY, "true");
      setIsSuccess(true);
      setFormData({ name: "", number: "", reference: "Plotza", location: "", email: "", message: "" });
      setErrors({});

      if (onSuccess) {
        setTimeout(() => onSuccess(), 800);
      }
      if (redirectAfterSubmit) {
        setTimeout(() => {
          window.location.href = "/thank-you";
        }, 1200);
      }
    } catch {
      toast({
        title: "❌ Submission Failed",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={`mx-auto w-full ${variant === "page" ? "max-w-lg" : "max-w-2xl"}`}>
      <div className="bg-card border border-border rounded-2xl shadow-elevated overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-br from-primary via-primary to-secondary p-6 text-center">
          <img
            src={logo}
            alt="Sathya Elite Properties"
            className="w-16 h-16 rounded-xl mx-auto mb-3 object-contain bg-white/90 p-1"
          />
          <h2 className="text-xl md:text-2xl font-serif text-primary-foreground">
            Enquire Now – DTCP Plots in Redhills
          </h2>
          <p className="text-primary-foreground/80 text-sm mt-1">
            Get details about DTCP &amp; RERA approved premium plots in Red Hills, Chennai
          </p>
        </div>

        {isSuccess ? (
          <div className="p-8 text-center form-success">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="h-8 w-8 text-primary" />
            </div>
            <h3 className="font-serif text-xl font-bold text-foreground mb-2">Thank you!</h3>
            <p className="text-muted-foreground mb-2">
              Your enquiry has been submitted successfully.
            </p>
            <p className="text-xs text-muted-foreground">Our team will contact you soon.</p>
          </div>
        ) : (
          <form id="lead_form" onSubmit={handleSubmit} className="p-5 md:p-6 space-y-3">
            <div className="space-y-1.5">
              <label className="text-xs font-medium flex items-center gap-1.5">
                <User className="h-3.5 w-3.5 text-primary" /> Name *
              </label>
              <Input
                placeholder="Enter your full name"
                value={formData.name}
                onChange={(e) => {
                  setFormData({ ...formData, name: e.target.value });
                  if (e.target.value.trim()) setErrors((p) => ({ ...p, name: undefined }));
                }}
                className={`h-10 border-2 focus:border-primary ${errors.name ? "border-red-500" : ""}`}
                maxLength={100}
              />
              {errors.name && <p className="text-xs text-red-500">{errors.name}</p>}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-xs font-medium flex items-center gap-1.5">
                  <Phone className="h-3.5 w-3.5 text-primary" /> Number *
                </label>
                <Input
                  type="tel"
                  placeholder="10-digit number"
                  value={formData.number}
                  onChange={handleNumberInput}
                  className={`h-10 border-2 focus:border-primary ${errors.number ? "border-red-500" : ""}`}
                  maxLength={10}
                  inputMode="numeric"
                />
                {errors.number && <p className="text-xs text-red-500">{errors.number}</p>}
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium flex items-center gap-1.5">
                  <UserCheck className="h-3.5 w-3.5 text-primary" /> Reference *
                </label>
                <Input
                  placeholder="Reference"
                  value={formData.reference}
                  onChange={(e) => setFormData({ ...formData, reference: e.target.value })}
                  className="h-10 border-2 focus:border-primary"
                  required
                  maxLength={100}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-primary" /> Location *
              </label>
              <Input
                placeholder="Your current location"
                value={formData.location}
                onChange={(e) => {
                  setFormData({ ...formData, location: e.target.value });
                  if (e.target.value.trim()) setErrors((p) => ({ ...p, location: undefined }));
                }}
                className={`h-10 border-2 focus:border-primary ${errors.location ? "border-red-500" : ""}`}
                maxLength={100}
              />
              {errors.location && <p className="text-xs text-red-500">{errors.location}</p>}
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5 text-primary" /> Email
              </label>
              <Input
                type="email"
                placeholder="Email (optional)"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="h-10 border-2 focus:border-primary"
                maxLength={255}
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium flex items-center gap-1.5">
                <MessageSquare className="h-3.5 w-3.5 text-primary" /> Message
              </label>
              <Textarea
                placeholder="Any specific requirements? (optional)"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                rows={2}
                maxLength={1000}
                className="border-2 focus:border-primary"
              />
            </div>

            <Button
              id="form_submit_btn"
              type="submit"
              variant="hero"
              className="w-full h-12 text-base font-semibold"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  <Send className="mr-2 h-5 w-5" />
                  Submit Enquiry
                </>
              )}
            </Button>

            <p className="text-[10px] text-center text-muted-foreground">
              By submitting, you agree to receive property updates via WhatsApp, SMS &amp; Email.
            </p>
          </form>
        )}
      </div>
    </div>
  );
};

export default InlineLeadForm;
