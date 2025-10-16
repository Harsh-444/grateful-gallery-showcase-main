import { Card, CardContent } from "@/components/ui/card";

const messages = [
  {
    name: "Harsh",
    role: "",
    message: "Uncle and Aunty, you've been like second parents to me. Your home was always filled with love, laughter, and the best food. Thank you for all the wonderful memories.",
    initial: "H "
  },
  {
    name: "Meet",
    role: "",
    message: "You taught me the importance of family, kindness, and always helping others. Your love has been my guiding light through everything.",
    initial: "M"
  },
];

export function ThankYouMessages() {
  return (
    <section className="py-20 px-4 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl font-bold mb-4 text-foreground">Messages from Family</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Heartfelt words of love and gratitude from your family who cherish you both so much
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {messages.map((message, index) => (
            <Card 
              key={index} 
              className="card-gradient border-border/50 smooth-transition hover:shadow-lg animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-full hero-gradient flex items-center justify-center text-white font-semibold flex-shrink-0 floating-icon">
                    {message.initial}
                  </div>
                  <div className="flex-1">
                    <div className="mb-4">
                      <h3 className="font-semibold text-foreground">{message.name}</h3>
                      <p className="text-sm text-muted-foreground">{message.role}</p>
                    </div>
                    <blockquote className="text-muted-foreground italic leading-relaxed">
                      "{message.message}"
                    </blockquote>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}