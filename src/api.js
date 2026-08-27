export function submitBugReport(data) {
  return new Promise((resolve, reject) => {
    window.setTimeout(() => {
      if (data.title.toLowerCase().includes('login')) {
        reject({
          status: 409,
          field: 'title',
          message: 'A bug report with a login-related title cannot be created.',
        })
        return
      }

      resolve({
        id: `BUG-${Math.floor(1000 + Math.random() * 9000)}`,
      })
    }, 1800)
  })
}
