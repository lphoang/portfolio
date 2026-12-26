import type { Metadata } from 'next'
import Link from 'next/link'

import { Icon } from '@/components/kanotes/Icon'
import { T } from '@/components/kanotes/T'

export const metadata: Metadata = {
  title: { absolute: 'Kanotes privacy policy' },
  description: 'What Kanotes reads, where it goes, and what is kept.',
  alternates: { canonical: 'https://kanotes.leph.dev/privacy' }
}

// The same text as screennote/docs/store/privacy-policy.md, which Google Play links to here.
/** [intro] comes before the list, [text] after it. */
type Part = {
  heading: string
  intro?: string
  list?: string[]
  text?: string[]
}

const english: Part[] = [
  {
    heading: 'What Kanotes reads, and when',
    intro: 'Kanotes only reads something when you ask it to:',
    list: [
      'Side button: when Kanotes is your digital assistant and you hold the side button, Android gives Kanotes the text and a screenshot of the screen you’re on.',
      'Quick Settings tile: Android asks your permission, then gives Kanotes a screenshot.',
      'Share: text or an image you share to Kanotes from another app.',
      'Widget: the text you last copied, when you tap the widget.',
      'The + button: what you type.'
    ],
    text: ['Text in screenshots and images is recognised on your phone.']
  },
  {
    heading: 'Where it is read',
    list: [
      'On your phone (the default). Gemini Nano, or the Gemma model on phones without Nano, reads the text on your phone. It does not leave your phone.',
      'Kanotes Cloud (optional subscription). If you subscribe, the text is sent to Google’s Gemini service (through Google Firebase) to be read, and the answer comes back to your phone. Kanotes doesn’t keep a copy anywhere else. Google doesn’t use this text to improve its products; it keeps it for a limited time only to catch misuse and meet legal requirements, and may store it briefly in any country where Google has data centres. To check that requests really come from Kanotes, Firebase App Check sends Google information about the app and your device’s integrity (Google Play Integrity).'
    ]
  },
  {
    heading: 'What is kept, and where',
    list: [
      'Saved events go to the calendar you choose in Kanotes’ settings: by default a calendar called “Kanotes” that stays on your phone, or another calendar on your phone, such as your Google Calendar. Your Google account syncs events in a Google calendar like any other event. Kanotes only changes or deletes events it made.',
      'Saved notes, favorites and settings are stored in Kanotes on your phone.',
      'Nothing you save is uploaded or backed up by Kanotes, and nothing is moved to a new phone.',
      'Kanotes deletes or archives old items after the number of days you choose. Cleanup only deletes events in the “Kanotes” calendar; events in your other calendars stay there. Uninstalling Kanotes deletes its notes, favorites and settings. Events in the “Kanotes” calendar can be deleted in Kanotes or your calendar app.',
      'If you subscribe to Kanotes Cloud, Kanotes counts how many cloud reads you’ve used this month. The count stays on your phone.'
    ]
  },
  {
    heading: 'Other services Kanotes uses',
    list: [
      'Google Play Billing handles the Kanotes Cloud subscription. Kanotes only learns whether you’re subscribed; payment details stay with Google.',
      'Hugging Face hosts the Gemma model. Downloading it, once, sends your IP address and basic request details to Hugging Face, like any download.',
      'Google ML Kit runs text recognition and Gemini Nano on your phone. These Google libraries may send Google technical information, such as the device model and error reports; they don’t send what’s on your screen.',
      'Google Maps opens only when you tap a place, and then receives that place’s name.'
    ]
  },
  {
    heading: 'What Kanotes doesn’t do',
    text: [
      'No account. No ads. No analytics or tracking. Kanotes doesn’t sell or share your information.'
    ]
  },
  {
    heading: 'Permissions',
    list: [
      'Calendar: to list your calendars, and to add events to, and remove them from, the calendar you choose.',
      'Screen capture and digital assistant: only to read the screen when you ask, as described above.',
      'Internet: to download the Gemma model once, and for Kanotes Cloud.',
      'Foreground services: to keep a screenshot read or the Gemma download running while it happens. Android may show this as a notification.'
    ]
  },
  {
    heading: 'Children',
    text: ['Kanotes is not directed at children under 13.']
  },
  {
    heading: 'Changes',
    text: [
      'If this policy changes, the new version will be published here with a new date.'
    ]
  }
]

const vietnamese: Part[] = [
  {
    heading: 'Kanotes đọc gì, và khi nào',
    intro: 'Kanotes chỉ đọc khi bạn yêu cầu:',
    list: [
      'Phím cạnh: khi Kanotes là trợ lý kỹ thuật số và bạn giữ phím cạnh, Android đưa cho Kanotes chữ và ảnh chụp của màn hình đang mở.',
      'Ô Cài đặt nhanh: Android hỏi bạn trước, rồi đưa cho Kanotes một ảnh chụp màn hình.',
      'Chia sẻ: chữ hoặc ảnh bạn chia sẻ vào Kanotes từ ứng dụng khác.',
      'Tiện ích: chữ bạn vừa sao chép, khi bạn chạm vào tiện ích.',
      'Nút +: những gì bạn gõ.'
    ],
    text: [
      'Chữ trong ảnh chụp và hình ảnh được nhận dạng ngay trên điện thoại.'
    ]
  },
  {
    heading: 'Đọc ở đâu',
    list: [
      'Trên điện thoại (mặc định). Gemini Nano, hoặc mô hình Gemma trên điện thoại không có Nano, đọc chữ ngay trên điện thoại. Chữ không rời khỏi điện thoại.',
      'Kanotes Cloud (gói đăng ký, không bắt buộc). Nếu bạn đăng ký, chữ được gửi đến dịch vụ Gemini của Google (qua Google Firebase) để đọc, rồi kết quả trả về điện thoại. Kanotes không giữ bản sao ở nơi nào khác. Google không dùng chữ này để cải thiện sản phẩm của Google; Google chỉ giữ chữ trong một thời gian có hạn để phát hiện việc lạm dụng và đáp ứng yêu cầu pháp luật, và có thể lưu tạm ở bất kỳ quốc gia nào Google có trung tâm dữ liệu. Để chắc rằng yêu cầu thật sự đến từ Kanotes, Firebase App Check gửi cho Google thông tin về ứng dụng và độ toàn vẹn của thiết bị (Google Play Integrity).'
    ]
  },
  {
    heading: 'Giữ lại những gì, và ở đâu',
    list: [
      'Sự kiện đã lưu nằm trong lịch bạn chọn trong cài đặt của Kanotes: mặc định là lịch “Kanotes” chỉ có trên điện thoại, hoặc một lịch khác trên điện thoại như Google Calendar. Tài khoản Google đồng bộ sự kiện trong lịch Google như mọi sự kiện khác. Kanotes chỉ sửa hoặc xóa sự kiện do Kanotes tạo.',
      'Ghi chú đã lưu, mục yêu thích và cài đặt nằm trong Kanotes trên điện thoại.',
      'Kanotes không tải lên, không sao lưu những gì bạn lưu, và không chuyển chúng sang điện thoại mới.',
      'Kanotes tự xóa hoặc lưu trữ mục cũ sau số ngày bạn chọn. Khi dọn dẹp, Kanotes chỉ xóa sự kiện trong lịch “Kanotes”; sự kiện trong các lịch khác vẫn được giữ nguyên. Gỡ Kanotes sẽ xóa ghi chú, mục yêu thích và cài đặt của ứng dụng. Sự kiện trong lịch “Kanotes” có thể xóa trong Kanotes hoặc ứng dụng lịch.',
      'Nếu bạn đăng ký Kanotes Cloud, Kanotes đếm số lượt đọc trên đám mây đã dùng trong tháng. Con số này chỉ nằm trên điện thoại.'
    ]
  },
  {
    heading: 'Các dịch vụ khác Kanotes dùng',
    list: [
      'Google Play Billing xử lý gói Kanotes Cloud. Kanotes chỉ biết bạn đã đăng ký hay chưa; thông tin thanh toán do Google giữ.',
      'Hugging Face lưu trữ mô hình Gemma. Tải mô hình về (một lần) sẽ gửi địa chỉ IP và thông tin yêu cầu cơ bản đến Hugging Face, như mọi lần tải về.',
      'Google ML Kit chạy nhận dạng chữ và Gemini Nano trên điện thoại. Các thư viện này của Google có thể gửi cho Google thông tin kỹ thuật như loại máy và báo lỗi; chúng không gửi nội dung màn hình của bạn.',
      'Google Maps chỉ mở khi bạn chạm vào một địa điểm, và nhận tên địa điểm đó.'
    ]
  },
  {
    heading: 'Kanotes không làm gì',
    text: [
      'Không tài khoản. Không quảng cáo. Không phân tích hay theo dõi. Kanotes không bán hay chia sẻ thông tin của bạn.'
    ]
  },
  {
    heading: 'Quyền truy cập',
    list: [
      'Lịch: để xem danh sách lịch của bạn, và thêm hoặc xóa sự kiện trong lịch bạn chọn.',
      'Chụp màn hình và trợ lý kỹ thuật số: chỉ để đọc màn hình khi bạn yêu cầu, như trên.',
      'Internet: để tải mô hình Gemma một lần, và cho Kanotes Cloud.',
      'Dịch vụ chạy nền: để việc đọc ảnh chụp màn hình hoặc tải mô hình Gemma tiếp tục khi đang diễn ra. Android có thể hiện việc này thành một thông báo.'
    ]
  },
  { heading: 'Trẻ em', text: ['Kanotes không dành cho trẻ em dưới 13 tuổi.'] },
  {
    heading: 'Thay đổi',
    text: [
      'Nếu chính sách thay đổi, bản mới sẽ được đăng tại đây với ngày mới.'
    ]
  }
]

const CONTACT = 'lephuochoang1810@gmail.com'

export default function KanotesPrivacyPage() {
  return (
    <>
      <article className="k-wrap k-policy">
        <h1>
          <T
            vi="Chính sách quyền riêng tư của Kanotes"
            en="Kanotes privacy policy"
          />
        </h1>
        <p className="k-policy-date">
          <T vi="Có hiệu lực từ 08/12/2026" en="Effective 8 December 2026" />
        </p>
        <p className="k-text">
          <T
            vi="Kanotes do Lê Phước Hoàng làm ra. Chính sách này giải thích Kanotes đọc gì, dữ liệu đi đâu và được giữ lại những gì."
            en="Kanotes is made by Le Phuoc Hoang. This policy explains what Kanotes reads, where it goes, and what is kept."
          />
        </p>
        <Policy lang="en" parts={english} contactHeading="Contact" />
        <Policy lang="vi" parts={vietnamese} contactHeading="Liên hệ" />
      </article>
      <footer className="k-foot">
        <Link href="/apps/kanotes" className="k-back">
          <Icon name="arrowLeft" size={18} />
          Kanotes
        </Link>
      </footer>
    </>
  )
}

// One language's policy; CSS shows the visitor's language (see T).
function Policy({
  lang,
  parts,
  contactHeading
}: {
  lang: 'en' | 'vi'
  parts: Part[]
  contactHeading: string
}) {
  return (
    <section lang={lang} className={`k-${lang} k-policy-body`}>
      {parts.map(part => (
        <div key={part.heading}>
          <h2>{part.heading}</h2>
          {part.intro && <p>{part.intro}</p>}
          {part.list && (
            <ul>
              {part.list.map(item => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}
          {part.text?.map(line => (
            <p key={line}>{line}</p>
          ))}
        </div>
      ))}
      <h2>{contactHeading}</h2>
      <p>
        <a href={`mailto:${CONTACT}`} className="k-link">
          {CONTACT}
        </a>
      </p>
    </section>
  )
}
