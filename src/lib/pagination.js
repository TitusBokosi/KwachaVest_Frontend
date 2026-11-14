export function getPaginatedData(response) {
  const pageData = Array.isArray(response?.data)
    ? response
    : response?.data ?? response;

  return {
    items: Array.isArray(pageData?.data)
      ? pageData.data
      : Array.isArray(pageData)
        ? pageData
        : [],
    page: pageData?.page,
    totalPages: pageData?.totalPages,
  };
}
