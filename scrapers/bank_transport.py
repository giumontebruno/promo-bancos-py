"""Bounded retries for transient failures at public bank endpoints."""
import time

import requests


class IncompletePayload(ValueError):
    """The response cannot safely replace the previous source data."""


def load_with_retry(load, *, delays=(1, 3)):
    for attempt in range(len(delays) + 1):
        try:
            return load()
        except requests.HTTPError as error:
            if error.response is None or error.response.status_code not in {500, 502, 503, 504}:
                raise
            if attempt == len(delays):
                raise
        except (requests.exceptions.ConnectionError, requests.exceptions.Timeout,
                requests.exceptions.ChunkedEncodingError, IncompletePayload):
            if attempt == len(delays):
                raise
        time.sleep(delays[attempt])
