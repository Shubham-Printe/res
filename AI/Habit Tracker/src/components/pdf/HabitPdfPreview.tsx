"use client"

import { PDFDownloadLink, PDFViewer } from "@react-pdf/renderer"
import { HabitPdfDocument } from "./HabitPdfDocument"
import { Button } from "@/components/ui/button"

interface HabitPdfPreviewProps {
  month: Date
  habits: string[]
}

export function HabitPdfPreview({ month, habits }: HabitPdfPreviewProps) {
  return (
    <div className="space-y-4">
      <PDFDownloadLink
        document={<HabitPdfDocument month={month} habits={habits} />}
        fileName={`habit-tracker-${month.getFullYear()}-${month.getMonth() + 1}.pdf`}
      >
        {({ loading }) => (
          <Button disabled={loading}>
            {loading ? "Preparing PDF..." : "Download PDF"}
          </Button>
        )}
      </PDFDownloadLink>

      <div className="h-[700px] w-full border rounded-md overflow-hidden">
        <PDFViewer width="100%" height="100%">
          <HabitPdfDocument month={month} habits={habits} />
        </PDFViewer>
      </div>
    </div>
  )
}
