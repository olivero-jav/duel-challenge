import User from '../../schemas/User.js';

function calculateEngagement(task: any) {
  const { likes = 0, comments = 0, shares = 0, reach = 1 } = task;
  const score = likes + comments * 2 + shares * 3;
  const rate = score / reach;
  return { score, rate };
}

export async function getUsers() {
  const users = await User.find().lean();
  return users.map(user => {
    let totalScore = 0;
    let totalReach = 0;

    user.advocacy_programs.forEach((program: any) => {
      program.tasks_completed.forEach((task: any) => {
        const { score, rate } = calculateEngagement(task);
        totalScore += score;
        totalReach += task.reach || 0;
      });
    });

    const engagementRate = totalReach > 0 ? totalScore / totalReach : 0;

    return { ...user, engagementScore: totalScore, engagementRate };
  });
}

export async function getUserById(userId: string) {
  const user = await User.findOne({ user_id: userId }).lean();
  if (!user) return null;

  let totalScore = 0;
  let totalReach = 0;

  user.advocacy_programs.forEach((program: any) => {
    program.tasks_completed.forEach((task: any) => {
      const { score, rate } = calculateEngagement(task);
      totalScore += score;
      totalReach += task.reach || 0;
    });
  });

  const engagementRate = totalReach > 0 ? totalScore / totalReach : 0;

  return { ...user, engagementScore: totalScore, engagementRate };
}
