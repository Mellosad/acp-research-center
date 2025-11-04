/// <reference types="gtag.js" />

export const GA_TRACKING_ID = process.env.NEXT_PUBLIC_GA_ID

// GA4 이벤트 타입 정의
export interface GAEvent {
  action: string
  category: string
  label?: string
  value?: number
}

// 페이지뷰 추적
export const pageview = (url: string) => {
  if (typeof window !== 'undefined' && GA_TRACKING_ID) {
    gtag('config', GA_TRACKING_ID, {
      page_location: url,
    })
  }
}

// 이벤트 추적
export const event = ({ action, category, label, value }: GAEvent) => {
  if (typeof window !== 'undefined' && GA_TRACKING_ID) {
    gtag('event', action, {
      event_category: category,
      event_label: label,
      value: value,
    })
  }
}

// 비영리 단체별 커스텀 이벤트
export const trackDonation = (amount: number, method: string) => {
  event({
    action: 'donation',
    category: 'engagement',
    label: method,
    value: amount,
  })
}

export const trackVolunteerSignup = (program: string) => {
  event({
    action: 'volunteer_signup',
    category: 'engagement',
    label: program,
  })
}

export const trackNewsletterSignup = () => {
  event({
    action: 'newsletter_signup',
    category: 'engagement',
  })
}
