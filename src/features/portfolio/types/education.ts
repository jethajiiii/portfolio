export type Education = {
  id: string
  school: string
  degree?: string
  fieldOfStudy?: string
  period: {
    start?: string
    end?: string
    /** Single-point or expected date label (e.g. "Expected June 2027", "May 2022"). */
    label?: string
  }
  description?: string
  skills?: string[]
  isExpanded?: boolean
}
