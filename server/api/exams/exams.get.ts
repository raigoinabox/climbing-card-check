import { getAllExams } from "#server/utils/exams_db";
import { getExamStatus } from "#server/utils/exams_service";
import { z } from "zod";
import { isExaminerNameAllowed } from "#shared/utils/rights";

const queryParams = z.object({ userExamsOnly: z.literal(["true", "false"]) });

export default defineEventHandler(async (event) => {
  const { user } = await requireUserSession(event);
  const { userExamsOnly } = await getValidatedQuery(event, (query) =>
    queryParams.parse(query),
  );

  let exams = await getAllExams();
  if (userExamsOnly == "true" || !isExaminerNameAllowed(user.role)) {
    exams = exams.filter((exam) => exam.examiner == user.name);
  }

  const examsList = exams.toArray();
  const mapped = [];
  for (
    let i = examsList.length - 1;
    0 <= i && examsList.length <= i + 100;
    i--
  ) {
    const exam = examsList[i]!;
    mapped.push({
      uuid: exam.montonioUuid,
      name: exam.name,
      examDate: exam.examDate,
      email: exam.email,
      status: getExamStatus(exam),
    });
  }
  return mapped;
});
