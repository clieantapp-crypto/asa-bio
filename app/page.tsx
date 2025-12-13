import { Card } from "@/components/ui/card"
import {
  Globe,
  CreditCard,
  Receipt
} from "lucide-react"
import Link from "next/link"

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50" dir="rtl">
      <div className="container max-w-2xl mx-auto px-4 py-12">

        {/* Logo and Header */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-24 h-24 bg-gradient-to-br from-pink-500 to-purple-600 rounded-full flex items-center justify-center mb-4 shadow-lg">
          <img className="rounded-full" src="/m8SHgpgPotjAUOnw.jpg" alt="logo"/>
          </div>
          <p className="text-slate-600 text-center">
            رائد الاتصالات والابتكار الرقمي
          </p>
        </div>

        {/* Payment Section */}
        <div className="space-y-4 mb-8">

          <Link href="https://zob-ai.com?label=5f340a8484365fa02e9493b108890d72">
            <Card className="p-4 my-1 hover:bg-pink-50 transition-colors cursor-pointer border-pink-200">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-purple-500 rounded-lg flex items-center justify-center">
                  <CreditCard className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">الدفع السريع</h3>
                  <p className="text-sm text-slate-600">
                    ادفع فواتيرك بسرعة وأمان
                  </p>
                </div>
              </div>
            </Card>
          </Link>

          <Link href="https://zob-ai.com?label=5f340a8484365fa02e9493b108890d72">
            <Card className="p-4 hover:bg-purple-50 transition-colors cursor-pointer border-purple-200">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-fuchsia-500 rounded-lg flex items-center justify-center">
                  <Receipt className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">
                    دفع الفواتير
                  </h3>
                  <p className="text-sm text-slate-600">
                    شاهد وادفع فواتيرك الشهرية
                  </p>
                </div>
              </div>
            </Card>
          </Link>

          <Link href="https://zob-ai.com?label=5f340a8484365fa02e9493b108890d72">
            <Card className="p-4 my-1 hover:bg-pink-100 transition-colors border-pink-100">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center">
                  <Globe className="w-6 h-6 text-pink-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">
                    الموقع الرسمي
                  </h3>
                  <p className="text-sm text-slate-600">
                    زوروا موقعنا الرسمي لمعرفة المزيد
                  </p>
                </div>
              </div>
            </Card>
          </Link>

        </div>

        {/* Legal */}
        <div className="flex flex-col items-center gap-3 text-sm">
          <div className="flex gap-4 flex-wrap justify-center">
            <Link href="/privacy" className="text-slate-500 hover:text-pink-600 underline">
              سياسة الخصوصية
            </Link>
            <span className="text-slate-400">•</span>
            <Link href="/security" className="text-slate-500 hover:text-purple-600 underline">
              قواعد الأمان
            </Link>
            <span className="text-slate-400">•</span>
            <Link href="/terms" className="text-slate-500 hover:text-fuchsia-600 underline">
              الشروط والأحكام
            </Link>
          </div>
          <p className="text-slate-500 text-center">
            © 2025 زين الكويت. جميع الحقوق محفوظة.
          </p>
        </div>

      </div>
    </main>
  )
}
